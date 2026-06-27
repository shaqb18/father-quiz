import { AXES, type AxisId } from "../data/axes";
import type { Persona } from "../data/personas";
import { verdict } from "../lib/verdict";
import Avatar, { hasPortrait } from "./Avatar";

interface ResultVisualProps {
  persona: Persona;
  user: Record<AxisId, number>;
}

/** The on-screen result card — a responsive mirror of the exported StoryCard. */
export default function ResultVisual({ persona, user }: ResultVisualProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-edge bg-surface shadow-card">
      <div className="flex flex-col items-center px-6 py-9 text-center">
        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-muted">
          Do you know who your father is?
        </p>

        {hasPortrait(persona.id) && (
          <div className="mt-7">
            <Avatar persona={persona} size={150} />
          </div>
        )}

        <p className="mt-7 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted">
          Your father is
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold leading-tight tracking-tight text-ink">
          {persona.name}
        </h1>

        <p className="mt-5 text-sm leading-relaxed text-muted">{persona.blurb}</p>

        {/* Verdict on you — synthesized from your strongest axes */}
        <div className="mt-6 w-full rounded-2xl border border-edge bg-canvas/40 px-4 py-3">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-muted">
            The verdict on you
          </p>
          <p className="mt-1 font-display text-lg font-semibold leading-snug text-gradient">
            {verdict(user)}
          </p>
        </div>

        {/* You vs your father, per axis */}
        <div className="mt-7 w-full">
          <div className="mb-3 flex items-center justify-center gap-4 text-[0.65rem] text-muted">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-pink ring-2 ring-pink/30" /> You
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-muted bg-surface" /> Your father
            </span>
          </div>
          <div className="flex w-full flex-col gap-4">
            {AXES.map((axis) => (
              <AxisRow
                key={axis.id}
                axisId={axis.id}
                userScore={user[axis.id]}
                fatherScore={persona.coords[axis.id]}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AxisRow({
  axisId,
  userScore,
  fatherScore,
}: {
  axisId: AxisId;
  userScore: number;
  fatherScore: number;
}) {
  const axis = AXES.find((a) => a.id === axisId)!;
  const ux = (userScore + 100) / 2; // 0..100
  const fx = (fatherScore + 100) / 2;
  const left = Math.min(ux, fx);
  const width = Math.abs(ux - fx);

  return (
    <div className="w-full">
      <div className="mb-1.5 flex items-baseline justify-between text-[0.7rem]">
        <span className="text-muted">{axis.negPole}</span>
        <span className="font-semibold text-ink/80">{axis.publicLabel}</span>
        <span className="text-muted">{axis.posPole}</span>
      </div>
      <div className="relative h-3 w-full rounded-full bg-edge">
        {/* centre tick */}
        <div className="absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-canvas/70" />
        {/* gap segment between you and father */}
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-accent/40"
          style={{ left: `${left}%`, width: `${width}%` }}
        />
        {/* father marker */}
        <div
          className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-muted bg-surface"
          style={{ left: `${fx}%` }}
          title={`Your father: ${fatherScore}`}
        />
        {/* you marker */}
        <div
          className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink shadow-[0_0_0_4px_rgba(236,72,153,0.25)]"
          style={{ left: `${ux}%` }}
          title={`You: ${userScore}`}
        />
      </div>
    </div>
  );
}
