"use client";

import { useState } from "react";
import { motion as motionFM } from "framer-motion";
import { AI_TOOLS, AITool } from "@/data/ai-tools";
import { COMPARISON_METRICS } from "@/lib/constants";
import AISelector from "./AISelector";
import MetricBar from "./MetricBar";

export default function CompareSection() {
  // Default to ChatGPT vs Claude vs Gemini
  const [modelA, setModelA] = useState<AITool>(
    AI_TOOLS.find((x) => x.id === "chatgpt") || AI_TOOLS[0]
  );
  const [modelB, setModelB] = useState<AITool>(
    AI_TOOLS.find((x) => x.id === "claude") || AI_TOOLS[1]
  );
  const [modelC, setModelC] = useState<AITool>(
    AI_TOOLS.find((x) => x.id === "gemini") || AI_TOOLS[2]
  );

  return (
    <section
      id="compare"
      aria-label="Compare AI assistants side-by-side"
      style={{
        position: "relative",
        padding: "120px 0 80px",
        background: "#050505",
      }}
    >
      {/* Top divider line */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80vw",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(110,231,255,0.3), rgba(139,92,246,0.3), transparent)",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        
        {/* Heading */}
        <motionFM.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 12,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#8B5CF6",
              marginBottom: 12,
              fontWeight: 600,
            }}
          >
            Compare
          </p>
          <h2
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#ffffff",
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            Side-by-Side Comparison
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              color: "#606060",
              maxWidth: 480,
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Select any three tools to analyze performance ratings, pricing model, context sizes, and core strengths.
          </p>
        </motionFM.div>

        {/* Model Selectors */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 24,
            marginBottom: 48,
          }}
          className="max-md:grid-cols-1"
        >
          <AISelector
            label="Assistant A"
            selected={modelA}
            options={AI_TOOLS}
            onSelect={setModelA}
            color={modelA.accentColor}
          />
          <AISelector
            label="Assistant B"
            selected={modelB}
            options={AI_TOOLS}
            onSelect={setModelB}
            color={modelB.accentColor}
          />
          <AISelector
            label="Assistant C"
            selected={modelC}
            options={AI_TOOLS}
            onSelect={setModelC}
            color={modelC.accentColor}
          />
        </div>

        {/* Score comparison card */}
        <motionFM.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: "rgba(23, 23, 23, 0.85)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: 24,
            padding: "32px",
            marginBottom: 40,
            backdropFilter: "blur(20px)",
            boxShadow: "0 10px 32px rgba(0, 0, 0, 0.4)",
          }}
        >
          <h3
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontSize: 16,
              fontWeight: 600,
              color: "#ffffff",
              marginBottom: 24,
              borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              paddingBottom: 16,
            }}
          >
            Performance Evaluation
          </h3>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {COMPARISON_METRICS.map((m) => {
              const valA = modelA.scores[m.key as keyof typeof modelA.scores] || 0;
              const valB = modelB.scores[m.key as keyof typeof modelB.scores] || 0;
              const valC = modelC.scores[m.key as keyof typeof modelC.scores] || 0;
              return (
                <MetricBar
                  key={m.key}
                  label={m.label}
                  valA={valA}
                  valB={valB}
                  valC={valC}
                  colorA={modelA.accentColor}
                  colorB={modelB.accentColor}
                  colorC={modelC.accentColor}
                  modelAName={modelA.name}
                  modelBName={modelB.name}
                  modelCName={modelC.name}
                />
              );
            })}
          </div>
        </motionFM.div>

        {/* Detailed features comparisons table/grid */}
        <motionFM.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: "rgba(23, 23, 23, 0.85)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: 24,
            padding: "32px",
            backdropFilter: "blur(20px)",
            boxShadow: "0 10px 32px rgba(0, 0, 0, 0.4)",
          }}
        >
          <h3
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontSize: 16,
              fontWeight: 600,
              color: "#ffffff",
              marginBottom: 24,
              borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              paddingBottom: 16,
            }}
          >
            Technical & Pricing Specifications
          </h3>

          {/* Table-like Grid */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Developer */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr 1fr", gap: 24 }} className="max-md:grid-cols-1 max-md:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Company</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#ffffff", fontWeight: 500 }}>{modelA.company}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#ffffff", fontWeight: 500 }}>{modelB.company}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#ffffff", fontWeight: 500 }}>{modelC.company}</span>
            </div>

            <div style={{ height: 1, background: "rgba(255, 255, 255, 0.04)" }} />

            {/* Launch Year */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr 1fr", gap: 24 }} className="max-md:grid-cols-1 max-md:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Release Year</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#ffffff" }}>{modelA.releaseYear}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#ffffff" }}>{modelB.releaseYear}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#ffffff" }}>{modelC.releaseYear}</span>
            </div>

            <div style={{ height: 1, background: "rgba(255, 255, 255, 0.04)" }} />

            {/* Context window */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr 1fr", gap: 24 }} className="max-md:grid-cols-1 max-md:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Context Window</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: modelA.accentColor, fontWeight: 600 }}>{modelA.contextWindow || "N/A"}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: modelB.accentColor, fontWeight: 600 }}>{modelB.contextWindow || "N/A"}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: modelC.accentColor, fontWeight: 600 }}>{modelC.contextWindow || "N/A"}</span>
            </div>

            <div style={{ height: 1, background: "rgba(255, 255, 255, 0.04)" }} />

            {/* Free Tier Details */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr 1fr", gap: 24 }} className="max-md:grid-cols-1 max-md:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Free Tier</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B0B0B0", lineHeight: 1.5 }}>{modelA.freePlan || "N/A"}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B0B0B0", lineHeight: 1.5 }}>{modelB.freePlan || "N/A"}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B0B0B0", lineHeight: 1.5 }}>{modelC.freePlan || "N/A"}</span>
            </div>

            <div style={{ height: 1, background: "rgba(255, 255, 255, 0.04)" }} />

            {/* Pricing Model */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr 1fr", gap: 24 }} className="max-md:grid-cols-1 max-md:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Pricing Type</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B0B0B0", lineHeight: 1.5 }}>{modelA.pricing}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B0B0B0", lineHeight: 1.5 }}>{modelB.pricing}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B0B0B0", lineHeight: 1.5 }}>{modelC.pricing}</span>
            </div>

            <div style={{ height: 1, background: "rgba(255, 255, 255, 0.04)" }} />

            {/* Best Use Cases */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr 1fr", gap: 24 }} className="max-md:grid-cols-1 max-md:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Best For</span>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {modelA.bestUseCases.slice(0, 3).map((use) => (
                  <span
                    key={use}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: `${modelA.accentColor}10`,
                      border: `1px solid ${modelA.accentColor}25`,
                      fontFamily: "Inter, sans-serif",
                      fontSize: 11,
                      color: modelA.accentColor,
                      fontWeight: 500,
                    }}
                  >
                    {use}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {modelB.bestUseCases.slice(0, 3).map((use) => (
                  <span
                    key={use}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: `${modelB.accentColor}10`,
                      border: `1px solid ${modelB.accentColor}25`,
                      fontFamily: "Inter, sans-serif",
                      fontSize: 11,
                      color: modelB.accentColor,
                      fontWeight: 500,
                    }}
                  >
                    {use}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {modelC.bestUseCases.slice(0, 3).map((use) => (
                  <span
                    key={use}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: `${modelC.accentColor}10`,
                      border: `1px solid ${modelC.accentColor}25`,
                      fontFamily: "Inter, sans-serif",
                      fontSize: 11,
                      color: modelC.accentColor,
                      fontWeight: 500,
                    }}
                  >
                    {use}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motionFM.div>

        {/* Disclaimer */}
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 12,
            color: "#404040",
            lineHeight: 1.6,
            textAlign: "center",
            marginTop: 32,
            maxWidth: 600,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Disclaimer: Scores are qualitative estimates based on editorial review and testing, not strict scientific benchmarks.
        </p>

      </div>
    </section>
  );
}
