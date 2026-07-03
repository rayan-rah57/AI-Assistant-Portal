"use client";

/**
 * ScrollIndicator
 * An animated chevron that bounces vertically to invite scrolling.
 */
export default function ScrollIndicator() {
  return (
    <div
      aria-label="Scroll down to explore"
      role="img"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        opacity: 0.5,
        animation: "scroll-fade-in 1s 2.5s ease forwards",
      }}
    >
      {/* Label */}
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 11,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#B0B0B0",
        }}
      >
        Scroll
      </span>

      {/* Animated mouse icon */}
      <div
        style={{
          width: 24,
          height: 38,
          borderRadius: 12,
          border: "1.5px solid rgba(110,231,255,0.4)",
          position: "relative",
          display: "flex",
          justifyContent: "center",
          paddingTop: 6,
        }}
      >
        {/* Scroll wheel dot */}
        <div
          style={{
            width: 4,
            height: 8,
            borderRadius: 2,
            background: "#6EE7FF",
            animation: "scroll-wheel 1.6s ease-in-out infinite",
            boxShadow: "0 0 6px rgba(110,231,255,0.8)",
          }}
        />
      </div>

      {/* Chevrons */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          animation: "scroll-chevron-bounce 1.6s ease-in-out infinite",
        }}
      >
        {[0, 1].map((i) => (
          <svg
            key={i}
            width="12"
            height="7"
            viewBox="0 0 12 7"
            fill="none"
            aria-hidden="true"
            style={{ opacity: i === 0 ? 0.6 : 0.3 }}
          >
            <path
              d="M1 1l5 5 5-5"
              stroke="#6EE7FF"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ))}
      </div>

      <style>{`
        @keyframes scroll-fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 0.5; transform: translateY(0); }
        }
        @keyframes scroll-wheel {
          0%   { transform: translateY(0); opacity: 1; }
          50%  { transform: translateY(10px); opacity: 0.3; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes scroll-chevron-bounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(4px); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="scroll-"] { animation: none !important; opacity: 0.4 !important; }
        }
      `}</style>
    </div>
  );
}
