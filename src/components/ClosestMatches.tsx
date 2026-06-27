import type { RankedPersona } from "../lib/scoring";
import Avatar, { hasPortrait } from "./Avatar";

interface ClosestMatchesProps {
  top3: RankedPersona[];
}

// The gag: your closest matches are your political family.
const RELATIONS = ["Father", "Uncle", "Cousin"];

/** "Your political family" — the top matches relabelled as relatives. */
export default function ClosestMatches({ top3 }: ClosestMatchesProps) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
        Your political family
      </h3>
      <div className="flex flex-col gap-2">
        {top3.map((r, i) => (
          <div
            key={r.persona.id}
            className="flex items-center gap-3 rounded-2xl border border-edge bg-surface px-3 py-3"
          >
            <span className="w-14 shrink-0 text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-gradient">
              {RELATIONS[i] ?? `#${i + 1}`}
            </span>
            {hasPortrait(r.persona.id) && <Avatar persona={r.persona} size={44} />}
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-base font-semibold text-ink">
                {r.persona.name}
              </p>
              <p className="truncate text-xs text-muted">{r.persona.blurb}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
