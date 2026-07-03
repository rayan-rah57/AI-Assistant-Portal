"use client";

import { motion } from "framer-motion";

interface MetricBarProps {
  label: string;
  valA: number;
  valB: number;
  colorA: string;
  colorB: string;
  modelAName: string;
  modelBName: string;
}

export default function MetricBar({
  label,
  valA,
  valB,
  colorA,
  colorB,
  modelAName,
  modelBName,
}: MetricBarProps) {
  const winner = valA > valB ? "A" : valB > valA ? "B" : "Tie";

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 120px 1fr",
        alignItems: "center",
        gap: 16,
        padding: "12px 0",
        borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
      }}
      className="max-sm:grid-cols-1 max-sm:gap-4 max-sm:text-center max-sm:border-b max-sm:pb-6"
    >
      {/* Model A (Left side - progress goes right-to-left on desktop) */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: 12,
          position: "relative",
        }}
        className="max-sm:justify-between max-sm:flex-row-reverse"
      >
        <span
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: 14,
            fontWeight: 700,
            color: winner === "A" ? colorA : "#808080",
            textShadow: winner === "A" ? `0 0 10px ${colorA}40` : "none",
            minWidth: 28,
            textAlign: "right",
          }}
        >
          {valA}
        </span>

        {/* Bar container */}
        <div
          style={{
            width: "100%",
            maxWidth: 240,
            height: 6,
            background: "rgba(255, 255, 255, 0.04)",
            borderRadius: 999,
            overflow: "hidden",
            position: "relative",
          }}
          className="max-sm:max-w-none"
        >
          {/* Progress fill */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${valA}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, transparent, ${colorA})`,
              position: "absolute",
              right: 0, // Fill from right-to-left
            }}
            className="max-sm:left-0 max-sm:right-auto max-sm:bg-[linear-gradient(90deg,var(--colorA),transparent)]"
            // Set variables dynamically so class selectors can customize directions
            data-color-a={colorA}
          />
        </div>

        {/* Winner indicator dot (left side) */}
        {winner === "A" && (
          <span
            aria-label={`${modelAName} wins this category`}
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: colorA,
              boxShadow: `0 0 12px ${colorA}`,
            }}
            className="max-sm:hidden"
          />
        )}
      </div>

      {/* Center Label */}
      <div style={{ textAlign: "center" }}>
        <span
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: 11,
            fontWeight: 600,
            color: "#606060",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
      </div>

      {/* Model B (Right side - progress goes left-to-right) */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: 12,
          position: "relative",
        }}
        className="max-sm:justify-between"
      >
        {/* Winner indicator dot (right side) */}
        {winner === "B" && (
          <span
            aria-label={`${modelBName} wins this category`}
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: colorB,
              boxShadow: `0 0 12px ${colorB}`,
            }}
            className="max-sm:hidden"
          />
        )}

        {/* Bar container */}
        <div
          style={{
            width: "100%",
            maxWidth: 240,
            height: 6,
            background: "rgba(255, 255, 255, 0.04)",
            borderRadius: 999,
            overflow: "hidden",
            position: "relative",
          }}
          className="max-sm:max-w-none"
        >
          {/* Progress fill */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${valB}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${colorB}, transparent)`,
              position: "absolute",
              left: 0,
            }}
          />
        </div>

        <span
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: 14,
            fontWeight: 700,
            color: winner === "B" ? colorB : "#808080",
            textShadow: winner === "B" ? `0 0 10px ${colorB}40` : "none",
            minWidth: 28,
            textAlign: "left",
          }}
        >
          {valB}
        </span>
      </div>
    </div>
  );
}
