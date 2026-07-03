"use client";

/**
 * GridOverlay
 * Subtle dot-grid / line-grid background pattern across the entire page.
 * SVG data URI — zero JS, zero paint cost.
 */
export default function GridOverlay() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        // Dot grid via radial-gradient
        backgroundImage: `
          radial-gradient(
            circle,
            rgba(255,255,255,0.06) 1px,
            transparent 1px
          )
        `,
        backgroundSize: "40px 40px",
        // Fade toward edges so it doesn't compete with content
        maskImage:
          "radial-gradient(ellipse 100% 100% at 50% 50%, black 20%, transparent 80%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 100% 100% at 50% 50%, black 20%, transparent 80%)",
      }}
    />
  );
}
