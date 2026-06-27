import { useCallback, useMemo, useState } from "react";
import { QUESTIONS } from "./data/questions";
import type { Answers } from "./lib/scoring";

export type View = "landing" | "quiz" | "calculating" | "result";

export interface QuizState {
  view: View;
  answers: Answers;
  /** Index of the current question in the quiz flow. */
  index: number;
  answeredCount: number;
  total: number;
  current: (typeof QUESTIONS)[number];
  /** Whether to show the themed round interstitial before the current question. */
  showRoundIntro: boolean;

  start: () => void;
  answer: (value: number) => void;
  back: () => void;
  dismissRoundIntro: () => void;
  finishCalculating: () => void;
  restart: () => void;
  goTo: (view: View) => void;
}

export function useQuiz(): QuizState {
  const [view, setView] = useState<View>("landing");
  const [answers, setAnswers] = useState<Answers>({});
  const [index, setIndex] = useState(0);
  const [showRoundIntro, setShowRoundIntro] = useState(false);

  const total = QUESTIONS.length;
  const current = QUESTIONS[Math.min(index, total - 1)];
  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);

  const start = useCallback(() => {
    setAnswers({});
    setIndex(0);
    setShowRoundIntro(true); // open with the first round's interstitial
    setView("quiz");
  }, []);

  const answer = useCallback(
    (value: number) => {
      setAnswers((prev) => ({ ...prev, [QUESTIONS[index].id]: value }));
      const next = index + 1;
      if (next >= total) {
        setView("calculating");
        return;
      }
      setIndex(next);
      // Crossing into a new axis → show that round's interstitial.
      if (QUESTIONS[next].axis !== QUESTIONS[index].axis) setShowRoundIntro(true);
    },
    [index, total],
  );

  const back = useCallback(() => {
    setShowRoundIntro(false);
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const dismissRoundIntro = useCallback(() => setShowRoundIntro(false), []);

  const finishCalculating = useCallback(() => setView("result"), []);

  const restart = useCallback(() => {
    setAnswers({});
    setIndex(0);
    setShowRoundIntro(false);
    setView("landing");
  }, []);

  const goTo = useCallback((v: View) => setView(v), []);

  return {
    view,
    answers,
    index,
    answeredCount,
    total,
    current,
    showRoundIntro,
    start,
    answer,
    back,
    dismissRoundIntro,
    finishCalculating,
    restart,
    goTo,
  };
}
