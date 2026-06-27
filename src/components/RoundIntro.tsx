import { useEffect } from "react";
import type { Round } from "../data/rounds";

interface RoundIntroProps {
  round: Round;
  number: number; // 1-based round number
  total: number; // total rounds
  onContinue: () => void;
}

export default function RoundIntro({ round, number, total, onContinue }: RoundIntroProps) {
  // Any key (or Enter/Space) advances into the round.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || /^[1-5]$/.test(e.key)) {
        e.preventDefault();
        onContinue();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onContinue]);

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <p className="mb-6 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-muted">
          Round {number} of {total}
        </p>

        <div
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border border-edge bg-surface text-5xl shadow-glow"
          aria-hidden
        >
          {round.emoji}
        </div>

        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-gradient sm:text-5xl">
          {round.title}
        </h1>

        <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">{round.subtitle}</p>

        <button
          onClick={onContinue}
          className="mt-10 w-full max-w-xs rounded-2xl bg-accent px-8 py-4 font-display text-lg font-semibold text-white shadow-glow transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
        >
          {number === 1 ? "Let’s go →" : "Next round →"}
        </button>

        {/* round progress pips */}
        <div className="mt-8 flex items-center gap-2">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i + 1 === number ? "w-6 bg-accent" : i + 1 < number ? "w-1.5 bg-violet/60" : "w-1.5 bg-edge"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
