import { AXES } from "../data/axes";
import { PERSONAS } from "../data/personas";
import { IMAGE_MANIFEST } from "../data/imageManifest";

interface AboutProps {
  onBack: () => void;
}

export default function About({ onBack }: AboutProps) {
  const credits = PERSONAS.map((p) => ({ persona: p, entry: IMAGE_MANIFEST[p.id] })).filter(
    (c) => !!c.entry,
  );

  return (
    <div className="flex min-h-[100dvh] flex-col items-center px-5 py-10">
      <div className="mx-auto w-full max-w-md">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <h1 className="font-display text-3xl font-bold tracking-tight text-ink">About</h1>

        {/* Methodology */}
        <section className="mt-7">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            How it works
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            You answer 50 statements on a 5-point agree/disagree scale. Each statement loads onto
            one of five political axes; your answers are summed (reverse-keyed items flipped) and
            normalised to a &minus;100&hellip;+100 score per axis. We then place you in 5-D space and
            find the nearest of 29 figures by straight-line (Euclidean) distance &mdash; the closest
            one is your &ldquo;father&rdquo;, with a match % derived from that distance.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-2">
            {AXES.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between rounded-xl border border-edge bg-surface px-4 py-2.5 text-sm"
              >
                <span className="font-semibold text-ink">{a.publicLabel}</span>
                <span className="text-muted">
                  {a.negPole} &harr; {a.posPole}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <section className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Disclaimer</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            This is a satirical, educational toy &mdash; not a scientific instrument or a political
            endorsement. The figures&rsquo; coordinates are rough, opinionated caricatures for
            entertainment, not factual claims about any person&rsquo;s views. &ldquo;Your
            father&rdquo; is a deliberate joke about dynasty politics and applies regardless of
            gender. Not affiliated with, endorsed by, or representing any party, campaign, or
            individual.
          </p>
        </section>

        {/* Photo credits */}
        <section className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Photo credits
          </h2>
          {credits.length === 0 ? (
            <p className="mt-3 text-sm leading-relaxed text-muted">
              No bundled portraits yet &mdash; every figure currently renders as an initials avatar.
              When real photos are added (from Wikimedia Commons, public-domain, or parliament.lk
              sources), their attributions will be listed here automatically.
            </p>
          ) : (
            <ul className="mt-3 flex flex-col gap-2">
              {credits.map(({ persona, entry }) => (
                <li
                  key={persona.id}
                  className="rounded-xl border border-edge bg-surface px-4 py-3 text-sm"
                >
                  <span className="font-semibold text-ink">{persona.name}</span>
                  <span className="block text-xs text-muted">
                    {entry!.attribution} &middot;{" "}
                    <a
                      href={entry!.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-2 hover:text-ink"
                    >
                      {entry!.license}
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
