import { describe, it, expect } from "vitest";
import { distance, rankPersonas, tilt } from "./scoring";
import { PERSONAS } from "../data/personas";
import { QUESTIONS } from "../data/questions";
import { AXES } from "../data/axes";

describe("data integrity", () => {
  it("has 50 questions, every axis covered with unique ids", () => {
    expect(QUESTIONS).toHaveLength(50);
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(50);
    for (const axis of AXES) {
      // uneven per-axis counts are intentional, but each axis needs enough to be stable
      expect(QUESTIONS.filter((q) => q.axis === axis.id).length).toBeGreaterThanOrEqual(8);
    }
  });

  it("keeps a forward/reverse balance to limit acquiescence bias", () => {
    const reverse = QUESTIONS.filter((q) => q.reverse).length;
    const forward = QUESTIONS.length - reverse;
    expect(Math.abs(forward - reverse)).toBeLessThanOrEqual(6);
  });

  it("has 29 personas with unique ids", () => {
    expect(PERSONAS).toHaveLength(29);
    expect(new Set(PERSONAS.map((p) => p.id)).size).toBe(29);
  });
});

describe("scoring — spec worked example (formula check)", () => {
  // Validates the distance/similarity maths against the spec's worked example.
  // Uses literal coords (the spec's original Mahinda vector) so persona-coordinate
  // tuning can't break the formula test.
  const user = { geo: 40, integrity: 70, style: 85, social: 75, economy: 20 };
  const reference = {
    id: "spec_example",
    name: "Spec Example",
    tier: 1 as const,
    coords: { geo: 70, integrity: -60, style: 90, social: 70, economy: -30 },
    blurb: "",
  };

  it("distance ≈ 142.7", () => {
    const d = distance(user, reference);
    // Δ = −30, +130, −5, +5, +50 → √20350 ≈ 142.65
    expect(d).toBeCloseTo(142.65, 1);
  });

  it("similarity ≈ 68%", () => {
    const MAX = Math.sqrt(5 * 200 * 200);
    const sim = Math.round(100 * (1 - distance(user, reference) / MAX));
    expect(sim).toBe(68);
  });
});

describe("tilt", () => {
  it("maps a positive score to the pos pole at 50..100", () => {
    const t = tilt("geo", 44);
    expect(t.pole).toBe("China-leaning");
    expect(t.pct).toBe(72);
  });

  it("maps a negative score to the neg pole", () => {
    const t = tilt("geo", -100);
    expect(t.pole).toBe("West-leaning");
    expect(t.pct).toBe(100);
  });
});

describe("rankPersonas", () => {
  it("returns a sorted ranking with best + top3", () => {
    // Answer everything 'Agree' (+1) → some deterministic ranking
    const answers = Object.fromEntries(QUESTIONS.map((q) => [q.id, 1]));
    const { ranked, best, top3 } = rankPersonas(answers);
    expect(ranked).toHaveLength(29);
    expect(top3).toHaveLength(3);
    expect(best).toEqual(ranked[0]);
    for (let i = 1; i < ranked.length; i++) {
      expect(ranked[i].distance).toBeGreaterThanOrEqual(ranked[i - 1].distance);
    }
  });
});
