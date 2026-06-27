import { useRef, useState } from "react";
import { rankPersonas, type Answers } from "../lib/scoring";
import { downloadResult } from "../lib/share";
import ResultVisual from "./ResultVisual";
import ClosestMatches from "./ClosestMatches";
import StoryCard from "./StoryCard";

interface ResultCardProps {
  answers: Answers;
  onRestart: () => void;
  onAbout: () => void;
}

const SHARE_URL = "your-url.com";

export default function ResultCard({ answers, onRestart, onAbout }: ResultCardProps) {
  const { user, best, top3 } = rankPersonas(answers);
  const storyRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);

  const persona = best.persona;

  const onDownload = async () => {
    if (!storyRef.current) return;
    setBusy(true);
    try {
      await downloadResult(storyRef.current);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-[100dvh] flex-col items-center px-5 py-10">
      <div className="mx-auto w-full max-w-md">
        {/* On-screen result card — a responsive mirror of the StoryCard */}
        <ResultVisual persona={persona} user={user} />

        {/* Download the 1080×1920 card as an image */}
        <button
          onClick={onDownload}
          disabled={busy}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-4 font-display text-base font-semibold text-white shadow-glow transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          {busy ? "Saving…" : "Download image"}
        </button>

        {/* Closest matches — always shown, directly under the download button */}
        <div className="mt-6">
          <ClosestMatches top3={top3} />
        </div>

        <button
          onClick={onRestart}
          className="mt-6 w-full rounded-2xl border border-edge bg-surface px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:border-violet/60"
        >
          Restart
        </button>

        <p className="mt-8 text-center text-xs text-muted">
          satire · not affiliated with anyone ·{" "}
          <button onClick={onAbout} className="underline underline-offset-2 hover:text-ink">
            About &amp; credits
          </button>
        </p>
      </div>

      {/* Hidden 1080×1920 export node */}
      <StoryCard ref={storyRef} persona={persona} user={user} shareUrl={SHARE_URL} />
    </div>
  );
}
