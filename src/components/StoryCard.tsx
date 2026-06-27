import { forwardRef } from "react";
import type { Persona } from "../data/personas";
import { AXES, type AxisId } from "../data/axes";
import { tilt } from "../lib/scoring";
import { verdict } from "../lib/verdict";
import Avatar, { hasPortrait } from "./Avatar";

interface StoryCardProps {
  persona: Persona;
  user: Record<AxisId, number>;
  shareUrl?: string;
}

/**
 * The hidden 1080×1920 (9:16) export node. Mounted off-screen at exact pixel
 * size so html-to-image renders crisply regardless of viewport. All sizing is
 * absolute px (no responsive units) so the export is deterministic.
 */
const StoryCard = forwardRef<HTMLDivElement, StoryCardProps>(function StoryCard(
  { persona, user, shareUrl = "your-url.com" },
  ref,
) {
  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        left: -99999,
        top: 0,
        width: 1080,
        height: 1920,
        background:
          "radial-gradient(60% 45% at 50% 8%, rgba(124,58,237,0.30) 0%, rgba(11,11,18,0) 60%)," +
          "radial-gradient(55% 40% at 80% 100%, rgba(236,72,153,0.22) 0%, rgba(11,11,18,0) 60%)," +
          "#0B0B12",
        color: "#F5F5FA",
        fontFamily: '"Inter", sans-serif',
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "110px 96px",
        boxSizing: "border-box",
      }}
    >
      {/* 1. Wordmark */}
      <div
        style={{
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: "0.32em",
          color: "#A1A1B5",
          textTransform: "uppercase",
        }}
      >
        Do you know who your father is?
      </div>

      {/* 2. Portrait (only when a real photo exists) */}
      {hasPortrait(persona.id) && (
        <div style={{ marginTop: 90 }}>
          <Avatar persona={persona} size={360} />
        </div>
      )}

      {/* 3. Eyebrow + name */}
      <div
        style={{
          marginTop: hasPortrait(persona.id) ? 64 : 120,
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: "0.3em",
          color: "#A1A1B5",
          textTransform: "uppercase",
        }}
      >
        Your father is
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: '"Space Grotesk", sans-serif',
          fontSize: persona.name.length > 18 ? 84 : 104,
          lineHeight: 1.02,
          fontWeight: 700,
          textAlign: "center",
          letterSpacing: "-0.02em",
          maxWidth: 880,
        }}
      >
        {persona.name}
      </div>

      {/* 4. Blurb */}
      <div
        style={{
          marginTop: 44,
          fontSize: 30,
          lineHeight: 1.45,
          color: "#A1A1B5",
          textAlign: "center",
          maxWidth: 840,
        }}
      >
        {persona.blurb}
      </div>

      {/* 5b. The verdict on you */}
      <div
        style={{
          marginTop: 44,
          width: "100%",
          borderRadius: 28,
          border: "1px solid #23232F",
          background: "rgba(11,11,18,0.5)",
          padding: "28px 36px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#A1A1B5",
          }}
        >
          The verdict on you
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: '"Space Grotesk", sans-serif',
            fontSize: 42,
            fontWeight: 700,
            lineHeight: 1.2,
            background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {verdict(user)}
        </div>
      </div>

      {/* 6. Five tilts */}
      <div style={{ marginTop: 64, width: "100%", display: "flex", flexDirection: "column", gap: 28 }}>
        {AXES.map((axis) => {
          const { pole, pct } = tilt(axis.id, user[axis.id]);
          return (
            <div key={axis.id} style={{ width: "100%" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 12,
                }}
              >
                <span style={{ fontSize: 30, fontWeight: 600, color: "#F5F5FA" }}>{pole}</span>
                <span
                  style={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#A1A1B5",
                  }}
                >
                  {pct}%
                </span>
              </div>
              <div style={{ height: 18, width: "100%", borderRadius: 9999, background: "#23232F" }}>
                <div
                  style={{
                    height: "100%",
                    width: `${pct}%`,
                    borderRadius: 9999,
                    background: "linear-gradient(90deg, #7C3AED 0%, #EC4899 100%)",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* 7. Footer */}
      <div
        style={{
          marginTop: "auto",
          paddingTop: 56,
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 26,
          color: "#A1A1B5",
        }}
      >
        <span>
          play at &rarr;{" "}
          <span style={{ color: "#F5F5FA", fontWeight: 600 }}>{shareUrl}</span>
        </span>
        <span
          style={{
            padding: "8px 20px",
            borderRadius: 9999,
            border: "1px solid #23232F",
            fontSize: 22,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          satire
        </span>
      </div>
    </div>
  );
});

export default StoryCard;
