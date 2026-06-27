import { useState } from "react";
import type { Persona } from "../data/personas";
import { IMAGE_MANIFEST } from "../data/imageManifest";

/** Whether a real portrait exists for this persona (used to reserve layout). */
export function hasPortrait(id: string): boolean {
  return !!IMAGE_MANIFEST[id];
}

interface AvatarProps {
  persona: Persona;
  /** Pixel size of the (square) avatar. */
  size: number;
  className?: string;
}

/**
 * Persona portrait with a gradient ring. Renders an <img> when a manifest
 * entry exists. If there is no entry — or the image fails to load — nothing
 * is rendered (no placeholder). The app works with zero images present.
 */
export default function Avatar({ persona, size, className }: AvatarProps) {
  const entry = IMAGE_MANIFEST[persona.id];
  const [broken, setBroken] = useState(false);

  if (!entry || broken) return null;

  const ring = Math.max(3, Math.round(size * 0.025));

  return (
    <div
      className={className}
      style={{
        width: size + ring * 2,
        height: size + ring * 2,
        borderRadius: "9999px",
        padding: ring,
        background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
        boxShadow: "0 20px 60px -15px rgba(124, 58, 237, 0.45)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "9999px",
          overflow: "hidden",
          background: "#15151F",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}personas/${entry.file}`}
          alt={persona.name}
          width={size}
          height={size}
          onError={() => setBroken(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    </div>
  );
}
