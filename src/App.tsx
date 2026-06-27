import { useState } from "react";
import { useQuiz } from "./state";
import Landing from "./components/Landing";
import Question from "./components/Question";
import Calculating from "./components/Calculating";
import ResultCard from "./components/ResultCard";
import About from "./components/About";
import Gallery from "./components/Gallery";
import RoundIntro from "./components/RoundIntro";
import { AXES } from "./data/axes";
import { ROUNDS } from "./data/rounds";

export default function App() {
  const quiz = useQuiz();
  const [showAbout, setShowAbout] = useState(false);

  // Dev-only preview of every result screen: open with #gallery
  if (typeof window !== "undefined" && window.location.hash === "#gallery") {
    return <Gallery />;
  }

  if (showAbout) {
    return <About onBack={() => setShowAbout(false)} />;
  }

  switch (quiz.view) {
    case "landing":
      return <Landing onStart={quiz.start} onAbout={() => setShowAbout(true)} />;

    case "quiz":
      if (quiz.showRoundIntro) {
        const roundNum = AXES.findIndex((a) => a.id === quiz.current.axis) + 1;
        return (
          <RoundIntro
            round={ROUNDS[quiz.current.axis]}
            number={roundNum}
            total={AXES.length}
            onContinue={quiz.dismissRoundIntro}
          />
        );
      }
      return (
        <Question
          question={quiz.current}
          index={quiz.index}
          total={quiz.total}
          currentValue={quiz.answers[quiz.current.id]}
          onAnswer={quiz.answer}
          onBack={quiz.back}
        />
      );

    case "calculating":
      return <Calculating onDone={quiz.finishCalculating} />;

    case "result":
      return (
        <ResultCard
          answers={quiz.answers}
          onRestart={quiz.restart}
          onAbout={() => setShowAbout(true)}
        />
      );
  }
}
