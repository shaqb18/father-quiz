import { useEffect } from "react";

interface CalculatingProps {
  onDone: () => void;
}

export default function Calculating({ onDone }: CalculatingProps) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 1500);
    return () => window.clearTimeout(t);
  }, [onDone]);

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-edge border-t-pink" />
        <div className="h-3 w-3 rounded-full bg-accent" />
      </div>
      <p className="mt-8 font-display text-xl font-semibold text-ink">Tracing your lineage&hellip;</p>
      <p className="mt-2 text-sm text-muted">Matching you against 29 political figures.</p>
    </div>
  );
}
