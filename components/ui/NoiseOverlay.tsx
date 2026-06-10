"use client";

/**
 * Full-page animated film-grain overlay using an SVG turbulence texture.
 */
export default function NoiseOverlay() {
  return (
    <div
      aria-hidden
      className="noise-overlay pointer-events-none fixed inset-0 z-[80] opacity-[0.05]"
    />
  );
}
