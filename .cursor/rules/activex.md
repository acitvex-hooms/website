# activeX website rules

## Brand

- Colours: purple #7828FF, light blue #64BFF4, navy #272789, off-white #F9F9FA, black #000.
- Accent gradient: linear-gradient(100deg, #7828FF, #64BFF4). Use it on the B2B hero only.
- Type: Nexa is the brand family. Montserrat is the licensed stand-in already loaded. Do not add a third family.
- Look: premium, technical, high contrast, one focal message per section.
- Never: stock fitness imagery, pastel wellness, before-and-after photos on B2B pages, AI-generated exercise footage.

## Copy

- No dashes as punctuation anywhere in user-facing copy.
- One primary CTA per page. The homepage may also show the secondary pilot action, and only in the hero and the closing block.
- Never invent prices, outcomes, partner names, clinical claims, user numbers, guarantees or scarcity.
- Any placeholder fact is written as [VERIFY] in the copy object or JSX so it is greppable before launch.
- activeX does not diagnose, treat, prescribe, rehabilitate or interpret medical information. No page may imply otherwise.
- The boundary sentence is identical everywhere: activeX delivers individualised exercise within precautions set by the responsible clinician, and reports adherence and relevant observations back. Clinical decisions remain with the clinician.
- Words that cannot appear as claims on B2B pages: treatment, therapy, rehabilitation, prescription, diagnosis, clinically proven, medically supervised, patient care, reverses, cures, prevents disease. They may appear only inside an explicit "does not" boundary.
- Replacement vocabulary: delivery, adherence, supervision within scope, exercise provision, physical function, and reporting.
- Ana appears as a practitioner and author of the proposal. No poetry, no literary styling, no links to a personal site from clinical pages.

## Code

- Keep the existing stack. No new framework, no CSS-in-JS library, no CMS, no Tailwind.
- Content for new B2B pages lives in typed objects in src/content/, not hardcoded in components, so copy can be edited without touching layout.
- Every new page is a route component with its own SEO meta via src/lib/seo.ts and src/components/Seo.tsx.
- Reuse existing components before creating new ones.
- Mobile base styles. Scale up only with min-width 601px and 901px.
- Do not change Stripe payment links or the App Store link.
