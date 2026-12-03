import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { Readable } from "node:stream";
import Stripe from "stripe";
import { fulfillCheckoutSession } from "./fulfill.mjs";
import { openEbookFile, verifyDownloadToken } from "./download.mjs";
import {
  sendChallengeApplication,
  sendPrivateCoachingEnquiry,
  sendPrivateCoachingOnboarding,
  sendPaperRequest,
  sendProtocolApplication,
} from "./email.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DIST = join(ROOT, "dist");
const isProd = process.env.NODE_ENV === "production" || existsSync(DIST);

const app = new Hono();

/** HTTP 301s for consumer routes moved under /app. Keep in sync with CONSUMER_REDIRECTS. */
const CONSUMER_REDIRECTS = {
  "/programs": "/app/programs",
  "/pricing": "/app/pricing",
  "/results": "/app/results",
  "/iq-framework": "/app/iq-framework",
  "/about": "/about/ana",
  "/pilot": "/protocol",
  "/pilot/apply": "/protocol/apply",
};

app.use("*", async (c, next) => {
  if (c.req.path.startsWith("/papers/")) {
    return c.text("Not found", 404);
  }
  if (c.req.method !== "GET" && c.req.method !== "HEAD") {
    await next();
    return;
  }
  const dest = CONSUMER_REDIRECTS[c.req.path];
  if (!dest) {
    await next();
    return;
  }
  const search = new URL(c.req.url).search;
  return c.redirect(`${dest}${search}`, 301);
});

app.get("/api/health", (c) =>
  c.json({
    ok: true,
    service: "activex-website",
    fulfillment: Boolean(
      process.env.STRIPE_SECRET_KEY &&
        process.env.SMTP_USER &&
        process.env.SMTP_PASS,
    ),
  }),
);

app.post("/api/stripe/webhook", async (c) => {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!secret || !stripeKey) {
    console.error("[webhook] missing STRIPE_WEBHOOK_SECRET or STRIPE_SECRET_KEY");
    return c.json({ error: "Webhook not configured" }, 500);
  }

  const stripe = new Stripe(stripeKey);
  const signature = c.req.header("stripe-signature");
  if (!signature) return c.json({ error: "Missing stripe-signature" }, 400);

  const rawBody = await c.req.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, secret);
  } catch (err) {
    console.error("[webhook] signature verify failed", err.message);
    return c.json({ error: `Webhook Error: ${err.message}` }, 400);
  }

  try {
    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      const session = event.data.object;
      const result = await fulfillCheckoutSession(session);
      if (!result.ok && result.error === "unknown_product") {
        // Acknowledge so Stripe doesn't retry forever; investigate in logs.
        console.error("[webhook] unknown product — configure STRIPE_PRICE_* or amounts");
      }
    } else {
      console.log(`[webhook] ignored ${event.type}`);
    }
    return c.json({ received: true });
  } catch (err) {
    console.error("[webhook] fulfill error", err);
    return c.json({ error: "Fulfillment failed" }, 500);
  }
});

app.post("/api/paper", async (c) => {
  let body;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Invalid request" }, 400);
  }

  const email = String(body?.email ?? "").trim().slice(0, 120);
  const source = String(body?.source ?? "").replace(/\s+/g, " ").trim().slice(0, 120) || "direct";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) return c.json({ error: "Enter a valid email address." }, 400);

  const pdfName = "The Gap Between Fitness and Medical Professionals (activeX).pdf";
  const pdfPath = join(ROOT, "server", "papers", pdfName);
  if (!existsSync(pdfPath)) {
    console.error("[paper] PDF missing");
    return c.json({ error: "Could not send the paper." }, 500);
  }

  try {
    await sendPaperRequest({ email, source, pdfPath });
    return c.json({ ok: true });
  } catch (err) {
    console.error("[paper] email failed", err);
    return c.json({ error: "Could not send the paper." }, 500);
  }
});

app.post("/api/protocol-apply", async (c) => {
  let body;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Invalid request" }, 400);
  }

  const field = (key, max = 240) =>
    String(body?.[key] ?? "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, max);

  const application = {
    organisation: field("organisation", 160),
    role: field("role", 120),
    country: field("country", 80),
    organisationType: field("organisationType", 80),
    group: field("group", 240),
    headcount: field("headcount", 80),
    currentProvision: field("currentProvision", 2000),
    timeframe: field("timeframe", 80),
    name: field("name", 120),
    whatsapp: field("whatsapp", 40),
    email: field("email", 120),
    source: field("source", 120) || "direct",
  };

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(application.email);
  const whatsappOk = (application.whatsapp.match(/\d/g) || []).length >= 8;
  const missing = [
    "organisation",
    "role",
    "country",
    "organisationType",
    "group",
    "headcount",
    "currentProvision",
    "timeframe",
    "name",
  ].some((key) => !application[key]);

  if (missing || !emailOk || !whatsappOk) {
    return c.json({ error: "Please complete the required fields." }, 400);
  }

  try {
    await sendProtocolApplication(application);
    return c.json({ ok: true });
  } catch (err) {
    console.error("[protocol-apply] email failed", err);
    return c.json({ error: "Could not send application." }, 500);
  }
});

app.post("/api/private-coaching", async (c) => {
  let body;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Invalid request" }, 400);
  }

  const field = (key, max = 240) =>
    String(body?.[key] ?? "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, max);

  const name = field("name", 80);
  const email = field("email", 120);
  const whatsapp = field("whatsapp", 40);
  const whoFor = field("whoFor", 40);
  const goal = field("goal", 240);
  const frequency = field("frequency", 80);
  const timeframe = field("timeframe", 80);
  const notes = field("notes", 1000);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !emailOk || !whatsapp || !whoFor || !goal || !frequency || !timeframe) {
    return c.json({ error: "Please complete the required fields." }, 400);
  }

  try {
    await sendPrivateCoachingEnquiry({
      name,
      email,
      whatsapp,
      whoFor,
      goal,
      frequency,
      timeframe,
      notes,
    });
    return c.json({ ok: true });
  } catch (err) {
    console.error("[private-coaching] email failed", err);
    return c.json({ error: "Could not send enquiry." }, 500);
  }
});

app.post("/api/private-coaching-onboarding", async (c) => {
  let body;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Invalid request" }, 400);
  }

  if (String(body?.company ?? "").trim()) {
    return c.json({ ok: true });
  }

  const type = body?.type === "health" ? "health" : body?.type === "intake" ? "intake" : "";
  if (!type) return c.json({ error: "Unknown form." }, 400);

  const fields = {};
  for (const [key, value] of Object.entries(body || {})) {
    if (key === "company" || key === "type") continue;
    if (!/^[a-zA-Z][a-zA-Z0-9]{0,40}$/.test(key)) continue;
    const text = Array.isArray(value) ? value.join(", ") : value;
    fields[key] = String(text ?? "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 2000);
  }

  const email = fields.email || "";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const name = fields.fullName || fields.signatureName || "";
  if (!name || !emailOk) {
    return c.json({ error: "Please complete the required fields." }, 400);
  }

  if (type === "intake") {
    const needed = [
      "whatsapp",
      "occupation",
      "mainGoal",
      "successLook",
      "trainingYears",
      "currentTraining",
      "trainingTypes",
      "painNow",
      "pastInjury",
      "medical",
      "restricted",
      "sleep",
      "stress",
      "travel",
      "trainDays",
      "bestTimes",
      "independent",
      "coachStyle",
      "value",
    ];
    if (needed.some((key) => !fields[key])) {
      return c.json({ error: "Please complete the required fields." }, 400);
    }
  } else {
    const needed = [
      "heartCondition",
      "chestPainActivity",
      "chestPainRest",
      "dizziness",
      "jointProblem",
      "bloodPressureMeds",
      "otherReason",
      "emergencyName",
      "emergencyPhone",
      "emergencyRelation",
      "needsClearance",
      "infoAccurate",
      "exerciseConsent",
      "seekAdvice",
      "privacyConsent",
      "coachingTerms",
      "signatureName",
    ];
    if (needed.some((key) => !fields[key])) {
      return c.json({ error: "Please complete the required fields." }, 400);
    }
  }

  try {
    await sendPrivateCoachingOnboarding({ type, fields });
    return c.json({ ok: true });
  } catch (err) {
    console.error("[private-coaching-onboarding] email failed", err);
    return c.json({ error: "Could not send form." }, 500);
  }
});

const CHALLENGE_INBOX = {
  hooms: {
    to: "hooms@activex.fit",
    name: "Xmas Shred Challenge",
    path: "/Hooms-challenge",
  },
};

app.post("/api/challenge-apply", async (c) => {
  let body;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "Invalid request" }, 400);
  }

  if (String(body?.company ?? "").trim()) {
    return c.json({ ok: true });
  }

  const challenge = CHALLENGE_INBOX[body?.slug];
  if (!challenge) return c.json({ error: "Unknown challenge." }, 400);

  const field = (key, max = 240) =>
    String(body?.[key] ?? "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, max);

  const name = field("name", 80);
  const email = field("email", 120);
  const whatsapp = field("whatsapp", 40);
  const age = field("age", 20);
  const goal = field("goal", 1000);
  const situation = field("situation", 1000);
  const instagram = field("instagram", 80);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailOk || !whatsapp || !age || !goal || !situation) {
    return c.json({ error: "Please complete the required fields." }, 400);
  }

  try {
    await sendChallengeApplication({
      to: challenge.to,
      challengeName: challenge.name,
      path: challenge.path,
      name,
      email,
      whatsapp,
      age,
      goal,
      situation,
      instagram,
    });
    return c.json({ ok: true });
  } catch (err) {
    console.error("[challenge-apply] email failed", err);
    return c.json({ error: "Could not send application." }, 500);
  }
});

app.get("/api/download/ebook", async (c) => {
  const token = c.req.query("token");
  if (!token) return c.text("Missing download token.", 400);

  const claims = verifyDownloadToken(token);
  if (!claims) {
    return c.text(
      "This download link is invalid or has expired. Email info@activex.fit and we’ll send a new one.",
      403,
    );
  }

  try {
    const file = await openEbookFile();
    const headers = {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${file.filename}"`,
      "Cache-Control": "no-store",
      "X-Download-Session": claims.sessionId,
    };
    if (file.contentLength) {
      headers["Content-Length"] = String(file.contentLength);
    }

    // Hono accepts a Web ReadableStream; convert Node stream when needed.
    const webStream =
      typeof Readable.toWeb === "function"
        ? Readable.toWeb(file.stream)
        : file.stream;

    return new Response(webStream, { status: 200, headers });
  } catch (err) {
    console.error("[download] error", err);
    return c.text(
      "The eBook file is temporarily unavailable. Email info@activex.fit for help.",
      503,
    );
  }
});

if (isProd) {
  app.use(
    "/*",
    serveStatic({
      root: "./dist",
    }),
  );

  app.notFound(async (c) => {
    if (c.req.path.startsWith("/api/")) {
      return c.json({ error: "Not found" }, 404);
    }
    const indexPath = join(DIST, "index.html");
    if (!existsSync(indexPath)) {
      return c.text("Build missing. Run npm run build.", 500);
    }
    return c.html(readFileSync(indexPath, "utf8"));
  });
} else {
  app.get("/", (c) =>
    c.text(
      "activeX API (dev). Vite serves the site; webhooks at POST /api/stripe/webhook",
    ),
  );
}

const port = Number(process.env.PORT || 8787);

serve({ fetch: app.fetch, port }, (info) => {
  console.log(
    `[server] listening on http://localhost:${info.port} (${isProd ? "prod+static" : "api-only"})`,
  );
});
