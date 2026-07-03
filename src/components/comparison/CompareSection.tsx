"use client";

import { useState } from "react";
import { motion as motionFM } from "framer-motion";
import { AI_ASSISTANTS, AIAssistant } from "@/data/ai";
import { COMPARISON_METRICS } from "@/lib/constants";
import AISelector from "./AISelector";
import MetricBar from "./MetricBar";

export default function CompareSection() {
  // Default to ChatGPT vs Claude
  const [modelA, setModelA] = useState<AIAssistant>(
    AI_ASSISTANTS.find((x) => x.id === "chatgpt") || AI_ASSISTANTS[0]
  );
  const [modelB, setModelB] = useState<AIAssistant>(
    AI_ASSISTANTS.find((x) => x.id === "claude") || AI_ASSISTANTS[1]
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

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px" }}>
        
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
            Select any two assistants to analyze performance ratings, pricing, context size, and features.
          </p>
        </motionFM.div>

        {/* Model Selectors */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            marginBottom: 48,
          }}
          className="max-xs:grid-cols-1"
        >
          <AISelector
            label="Assistant A"
            selected={modelA}
            options={AI_ASSISTANTS}
            onSelect={setModelA}
            color={modelA.color}
          />
          <AISelector
            label="Assistant B"
            selected={modelB}
            options={AI_ASSISTANTS}
            onSelect={setModelB}
            color={modelB.color}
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
            {COMPARISON_METRICS.map((m) => (
              <MetricBar
                key={m.key}
                label={m.label}
                valA={modelA.scores[m.key as keyof typeof modelA.scores]}
                valB={modelB.scores[m.key as keyof typeof modelB.scores]}
                colorA={modelA.color}
                colorB={modelB.color}
                modelAName={modelA.name}
                modelBName={modelB.name}
              />
            ))}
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
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr", gap: 24 }} className="max-sm:grid-cols-1 max-sm:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Company</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#ffffff", fontWeight: 500 }}>{modelA.company}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#ffffff", fontWeight: 500 }}>{modelB.company}</span>
            </div>

            <div style={{ height: 1, background: "rgba(255, 255, 255, 0.04)" }} />

            {/* Launch Year */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr", gap: 24 }} className="max-sm:grid-cols-1 max-sm:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Release Year</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#ffffff" }}>{modelA.launchYear}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#ffffff" }}>{modelB.launchYear}</span>
            </div>

            <div style={{ height: 1, background: "rgba(255, 255, 255, 0.04)" }} />

            {/* Context window */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr", gap: 24 }} className="max-sm:grid-cols-1 max-sm:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Context Window</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: modelA.color, fontWeight: 600 }}>{modelA.pricing.contextWindow || "N/A"}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: modelB.color, fontWeight: 600 }}>{modelB.pricing.contextWindow || "N/A"}</span>
            </div>

            <div style={{ height: 1, background: "rgba(255, 255, 255, 0.04)" }} />

            {/* Free Tier */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr", gap: 24 }} className="max-sm:grid-cols-1 max-sm:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Free Tier</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B0B0B0", lineHeight: 1.5 }}>{modelA.pricing.free}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B0B0B0", lineHeight: 1.5 }}>{modelB.pricing.free}</span>
            </div>

            <div style={{ height: 1, background: "rgba(255, 255, 255, 0.04)" }} />

            {/* Paid Tier */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr", gap: 24 }} className="max-sm:grid-cols-1 max-sm:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Paid Tier</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B0B0B0", lineHeight: 1.5 }}>{modelA.pricing.paid || "N/A"}</span>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B0B0B0", lineHeight: 1.5 }}>{modelB.pricing.paid || "N/A"}</span>
            </div>

            <div style={{ height: 1, background: "rgba(255, 255, 255, 0.04)" }} />

            {/* Best For */}
            <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 1fr", gap: 24 }} className="max-sm:grid-cols-1 max-sm:gap-2">
              <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", textTransform: "uppercase" }}>Best For</span>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {modelA.bestFor.map((use) => (
                  <span
                    key={use}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: `${modelA.color}10`,
                      border: `1px solid ${modelA.color}25`,
                      fontFamily: "Inter, sans-serif",
                      fontSize: 11,
                      color: modelA.color,
                      fontWeight: 500,
                    }}
                  >
                    {use}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {modelB.bestFor.map((use) => (
                  <span
                    key={use}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: `${modelB.color}10`,
                      border: `1px solid ${modelB.color}25`,
                      fontFamily: "Inter, sans-serif",
                      fontSize: 11,
                      color: modelB.color,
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
          Disclaimer: Scores are qualitative editorial estimates based on internal testing and reviews.
          They do not represent objective scientific benchmarks and may vary based on prompts and use cases.
        </p>

      </div>
    </section>
  );
}
