import { AXES, type AxisId } from "../data/axes";

type UserVector = Record<AxisId, number>;

// Punchy descriptors per pole, keyed by strength of lean.
const PHRASES: Record<AxisId, { pos: string; neg: string }> = {
  geo: { pos: "Beijing-friendly", neg: "West-facing" },
  integrity: { pos: "clean-handed", neg: "patronage-pragmatic" },
  style: { pos: "crowd-working", neg: "spreadsheet-driven" },
  social: { pos: "tradition-first", neg: "liberal-minded" },
  economy: { pos: "free-market", neg: "state-first" },
};

const NOUNS: Record<AxisId, { pos: string; neg: string }> = {
  geo: { pos: "sovereignty hawk", neg: "internationalist" },
  integrity: { pos: "institutionalist", neg: "fixer" },
  style: { pos: "populist", neg: "technocrat" },
  social: { pos: "traditionalist", neg: "progressive" },
  economy: { pos: "marketeer", neg: "redistributor" },
};

/**
 * A one-line "verdict" built from the two axes the user feels most strongly
 * about, e.g. "A clean-handed populist." Pure function of the user vector.
 */
export function verdict(user: UserVector): string {
  const ranked = AXES.map((a) => ({ id: a.id, score: user[a.id], mag: Math.abs(user[a.id]) }))
    .sort((a, b) => b.mag - a.mag);

  const strongest = ranked[0];
  const second = ranked[1];

  // Everyone-near-centre fallback.
  if (strongest.mag < 15) return "A hard-to-place centrist — equal parts everything.";

  const adj = strongest.score >= 0 ? PHRASES[strongest.id].pos : PHRASES[strongest.id].neg;
  const noun = second.score >= 0 ? NOUNS[second.id].pos : NOUNS[second.id].neg;

  return `A ${adj} ${noun}.`;
}
