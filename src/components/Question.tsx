import { useEffect, useState } from "react";
import type { Question as QuestionType } from "../data/questions";
import Progress from "./Progress";

interface QuestionProps {
  question: QuestionType;
  index: number; // 0-based
  total: number;
  currentValue: number | undefined;
  onAnswer: (value: number) => void;
  onBack: () => void;
}

const OPTIONS: { value: number; label: string }[] = [
  { value: 2, label: "Strongly Agree" },
  { value: 1, label: "Agree" },
  { value: 0, label: "Neutral" },
  { value: -1, label: "Disagree" },
  { value: -2, label: "Strongly Disagree" },
];

export default function Question({
  question,
  index,
  total,
  currentValue,
  onAnswer,
  onBack,
}: QuestionProps) {
  const [leaving, setLeaving] = useState(false);

  const select = (value: number) => {
    if (leaving) return;
    setLeaving(true);
    // ~150ms transition before advancing
    window.setTimeout(() => onAnswer(value), 150);
  };

  // Keyboard support: keys 1–5 map to the five options.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 5) {
        e.preventDefault();
        select(OPTIONS[n - 1].value);
      } else if (e.key === "Backspace" || e.key === "ArrowLeft") {
        onBack();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, leaving]);

  // Reset the leaving flag whenever we land on a new question.
  useEffect(() => {
    setLeaving(false);
  }, [index]);

  return (
    <div className="flex min-h-[100dvh] flex-col px-5 py-6">
      <div className="mx-auto flex w-full max-w-md items-center gap-4">
        <button
          onClick={onBack}
          disabled={index === 0}
          className="shrink-0 rounded-full p-2 text-muted transition-colors hover:text-ink disabled:opacity-30"
          aria-label="Back"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex-1">
          <Progress current={index + 1} total={total} />
        </div>
      </div>

      <div
        className={`mx-auto flex w-full max-w-md flex-1 flex-col justify-center transition-all duration-150 ${
          leaving ? "translate-y-1 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <h2 className="font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
          {question.text}
        </h2>

        <div className="mt-8 flex flex-col gap-3">
          {OPTIONS.map((opt, i) => {
            const active = currentValue === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => select(opt.value)}
                className={`group flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-150 active:scale-[0.99] ${
                  active
                    ? "border-transparent bg-accent text-white shadow-glow"
                    : "border-edge bg-surface text-ink hover:border-violet/60 hover:bg-surface/80"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-semibold ${
                    active ? "bg-white/20 text-white" : "bg-edge text-muted group-hover:text-ink"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="text-base font-medium">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mx-auto mt-4 w-full max-w-md text-center text-xs text-muted">
        Tip: press 1&ndash;5 to answer
      </p>
    </div>
  );
}
