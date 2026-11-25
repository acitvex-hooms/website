import { Sec } from "../components/ui";

/** Scaffold heading only. Later phases replace these routes. */
export function PlaceholderPage({ title }: { title: string }) {
  return (
    <Sec className="sec-page-hero">
      <h1 className="page-title" style={{ margin: 0 }}>
        {title}
      </h1>
    </Sec>
  );
}
