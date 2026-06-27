import { AXES, type AxisId } from "../data/axes";
import { QUESTIONS } from "../data/questions";
import { PERSONAS, type Persona } from "../data/personas";

export type Answers = Record<string, number>; // questionId -> -2..+2

// 1) Per-axis score, normalised to −100..+100
export function axisScores(answers: Answers): Record<AxisId, number> {
  const out = {} as Record<AxisId, number>;
  for (const axis of AXES) {
    const qs = QUESTIONS.filter((q) => q.axis === axis.id); // count varies per axis
    let raw = 0;
    for (const q of qs) {
      const v = answers[q.id] ?? 0;
      raw += q.reverse ? -v : v;
    }
    const max = qs.length * 2; // 13 * 2 = 26
    out[axis.id] = Math.round((raw / max) * 100);
  }
  return out;
}

// 2) Weighted Euclidean distance in 5D (default equal weights)
const MAX_DISTANCE = Math.sqrt(5 * 200 * 200); // ≈ 447.21

export function distance(user: Record<AxisId, number>, p: Persona): number {
  let sum = 0;
  for (const axis of AXES) {
    const d = user[axis.id] - p.coords[axis.id];
    sum += d * d;
  }
  return Math.sqrt(sum);
}

// 3) Ranked matches
export function rankPersonas(answers: Answers) {
  const user = axisScores(answers);
  const ranked = PERSONAS.map((p) => {
    const dist = distance(user, p);
    const similarity = Math.round(100 * (1 - dist / MAX_DISTANCE));
    return { persona: p, distance: dist, similarity };
  }).sort((a, b) => a.distance - b.distance);
  return { user, ranked, best: ranked[0], top3: ranked.slice(0, 3) };
}

export type RankedPersona = ReturnType<typeof rankPersonas>["ranked"][number];

// 4) Per-axis "tilt" for display: dominant pole + percentage 50..100
export function tilt(axisId: AxisId, score: number) {
  const axis = AXES.find((a) => a.id === axisId)!;
  const pole = score >= 0 ? axis.posPole : axis.negPole;
  const pct = Math.round(50 + Math.abs(score) / 2); // −100..100 -> map to 50..100 toward the pole
  return { pole, pct };
}
