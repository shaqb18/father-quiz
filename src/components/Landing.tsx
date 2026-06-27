interface LandingProps {
  onStart: () => void;
  onAbout: () => void;
}

export default function Landing({ onStart, onAbout }: LandingProps) {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <p className="mb-6 text-[0.7rem] font-medium uppercase tracking-[0.3em] text-muted">
          Sri Lankan political compass
        </p>

        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl">
          Do you know who your{" "}
          <span className="text-gradient">father</span> is?
        </h1>

        <p className="mt-5 max-w-sm text-base text-muted">
          50 questions. We&rsquo;ll find your political father.
        </p>

        <button
          onClick={onStart}
          className="mt-10 w-full max-w-xs rounded-2xl bg-accent px-8 py-4 font-display text-lg font-semibold text-white shadow-glow transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
        >
          Start
        </button>

        <p className="mt-8 text-xs text-muted">
          satire · not affiliated with anyone ·{" "}
          <button onClick={onAbout} className="underline underline-offset-2 hover:text-ink">
            About
          </button>
        </p>
      </div>
    </div>
  );
}
