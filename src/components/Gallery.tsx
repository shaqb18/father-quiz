import { PERSONAS } from "../data/personas";
import ResultVisual from "./ResultVisual";

/**
 * Dev-only preview of the result card for every persona (open with #gallery).
 * Each card uses the persona's own coordinates as the user vector, so the
 * tilts reflect that figure exactly.
 */
export default function Gallery() {
  return (
    <div className="min-h-[100dvh] px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-1 font-display text-2xl font-bold text-ink">
          All result screens ({PERSONAS.length})
        </h1>
        <p className="mb-8 text-sm text-muted">
          Preview of every possible &ldquo;father&rdquo; — real figures show a portrait, the rest
          show none.
        </p>
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4 [column-fill:_balance]">
          {PERSONAS.map((p) => (
            <div key={p.id} className="mb-6 break-inside-avoid">
              <p className="mb-2 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted">
                {p.id} · tier {p.tier}
                {p.fictional ? " · fictional" : ""}
              </p>
              <ResultVisual persona={p} user={p.coords} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
