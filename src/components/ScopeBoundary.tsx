import { boundaryCopy } from "../content/boundary";

/** The scope statement. Copy is not passed in, so pages cannot drift. */
export function ScopeBoundary() {
  return (
    <div className="scope-boundary">
      <h2 className="section-title scope-boundary-title">{boundaryCopy.title}</h2>
      <div className="scope-grid">
        <div className="scope-col">
          <h3>{boundaryCopy.doesTitle}</h3>
          {boundaryCopy.does.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="scope-col scope-col-not">
          <h3>{boundaryCopy.doesNotTitle}</h3>
          <ul>
            {boundaryCopy.doesNot.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
