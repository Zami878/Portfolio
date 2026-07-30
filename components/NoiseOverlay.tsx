"use client";

// SVG noise texture overlay — fixed position, very low opacity, mix-blend-mode overlay
// Generated inline as a base64 SVG filter to avoid external assets
export default function NoiseOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 select-none"
      style={{
        opacity: 0.04,
        mixBlendMode: "overlay",
      }}
    >
      <svg
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        width="300"
        height="300"
      >
        <filter id="noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}
