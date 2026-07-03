"use client";

/**
 * AuroraGradient
 * Slow-drifting radial gradient blobs — pure CSS animations.
 * Layered as a fixed background behind all content.
 */
export default function AuroraGradient() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {/* Primary cyan blob — top center */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "30%",
          width: "80vw",
          height: "80vw",
          maxWidth: 900,
          maxHeight: 900,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(110,231,255,0.10) 0%, transparent 70%)",
          animation: "aurora-drift-1 18s ease-in-out infinite alternate",
          willChange: "transform",
        }}
      />

      {/* Purple blob — bottom left */}
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "-10%",
          width: "70vw",
          height: "70vw",
          maxWidth: 800,
          maxHeight: 800,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(139,92,246,0.09) 0%, transparent 70%)",
          animation: "aurora-drift-2 22s ease-in-out infinite alternate",
          willChange: "transform",
        }}
      />

      {/* Secondary cyan — right side */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          right: "-15%",
          width: "60vw",
          height: "60vw",
          maxWidth: 700,
          maxHeight: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(110,231,255,0.06) 0%, transparent 70%)",
          animation: "aurora-drift-3 26s ease-in-out infinite alternate",
          willChange: "transform",
        }}
      />

      {/* Small accent — top right */}
      <div
        style={{
          position: "absolute",
          top: "5%",
          right: "10%",
          width: "30vw",
          height: "30vw",
          maxWidth: 400,
          maxHeight: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(139,92,246,0.07) 0%, transparent 70%)",
          animation: "aurora-drift-1 14s ease-in-out infinite alternate-reverse",
          willChange: "transform",
        }}
      />

      <style>{`
        @keyframes aurora-drift-1 {
          0%   { transform: translate(0px, 0px) scale(1); }
          33%  { transform: translate(40px, -30px) scale(1.05); }
          66%  { transform: translate(-20px, 20px) scale(0.98); }
          100% { transform: translate(30px, 40px) scale(1.03); }
        }
        @keyframes aurora-drift-2 {
          0%   { transform: translate(0px, 0px) scale(1); }
          33%  { transform: translate(-50px, 30px) scale(1.08); }
          66%  { transform: translate(30px, -40px) scale(0.95); }
          100% { transform: translate(-20px, -20px) scale(1.05); }
        }
        @keyframes aurora-drift-3 {
          0%   { transform: translate(0px, 0px) scale(1); }
          50%  { transform: translate(-40px, 50px) scale(1.1); }
          100% { transform: translate(20px, -30px) scale(0.96); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="aurora-drift"] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
