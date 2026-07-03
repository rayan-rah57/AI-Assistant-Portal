"use client";

import { motion } from "framer-motion";

interface MetricBarProps {
  label: string;
  valA: number;
  valB: number;
  valC: number;
  colorA: string;
  colorB: string;
  colorC: string;
  modelAName: string;
  modelBName: string;
  modelCName: string;
}

export default function MetricBar({
  label,
  valA,
  valB,
  valC,
  colorA,
  colorB,
  colorC,
  modelAName,
  modelBName,
  modelCName,
}: MetricBarProps) {
  const maxVal = Math.max(valA, valB, valC);
  
  const renderColumn = (val: number, color: string, name: string) => {
    const isHighest = val === maxVal;
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          position: "relative",
          width: "100%",
        }}
      >
        {/* Score indicator */}
        <span
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: 14,
            fontWeight: 700,
            color: isHighest ? color : "#808080",
            textShadow: isHighest ? `0 0 10px ${color}40` : "none",
            minWidth: 24,
          }}
        >
          {val}
        </span>

        {/* Progress Bar Container */}
        <div
          style={{
            flexGrow: 1,
            height: 6,
            background: "rgba(255, 255, 255, 0.04)",
            borderRadius: 999,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${val}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${color}, ${color}80)`,
              position: "absolute",
              left: 0,
            }}
          />
        </div>

        {/* Glow point for winner */}
        {isHighest && (
          <span
            aria-label={`${name} scores highest`}
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: color,
              boxShadow: `0 0 12px ${color}`,
              flexShrink: 0,
            }}
          />
        )}
      </div>
    );
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "150px 1fr 1fr 1fr",
        alignItems: "center",
        gap: 24,
        padding: "16px 0",
        borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
      }}
      className="max-sm:grid-cols-1 max-sm:gap-4 max-sm:border-b max-sm:pb-6"
    >
      {/* Category Label Column */}
      <div>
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

      {/* Model A Column */}
      {renderColumn(valA, colorA, modelAName)}

      {/* Model B Column */}
      {renderColumn(valB, colorB, modelBName)}

      {/* Model C Column */}
      {renderColumn(valC, colorC, modelCName)}
    </div>
  );
}
