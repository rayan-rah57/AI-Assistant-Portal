"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AIAssistant } from "@/data/ai";
import { COMPARISON_METRICS } from "@/lib/constants";

interface AIDetailModalProps {
  ai: AIAssistant | null;
  onClose: () => void;
}

// ── Score bar ──────────────────────────────────────────────────

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  const getBarColor = (v: number) => {
    if (v >= 85) return "#00D084";
    if (v >= 65) return "#6EE7FF";
    return "#8B5CF6";
  };
  const barColor = getBarColor(value);

  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#808080" }}>{label}</span>
        <span style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 12, fontWeight: 600, color: barColor }}>
          {value}
        </span>
      </div>
      <div
        style={{
          height: 4,
          borderRadius: 999,
          background: "rgba(255,255,255,0.06)",
          overflow: "hidden",
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${color}80, ${barColor})`,
          }}
        />
      </div>
    </div>
  );
}

// ── List item with icon ────────────────────────────────────────

function ListItem({ text, type }: { text: string; type: "strength" | "limitation" }) {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 10,
        fontFamily: "Inter, sans-serif",
        fontSize: 13,
        color: "#B0B0B0",
        lineHeight: 1.5,
        marginBottom: 8,
        listStyle: "none",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          marginTop: 1,
          flexShrink: 0,
          color: type === "strength" ? "#00D084" : "#FF4D67",
        }}
      >
        {type === "strength" ? "✓" : "−"}
      </span>
      {text}
    </li>
  );
}

// ── Main modal ────────────────────────────────────────────────

export default function AIDetailModal({ ai, onClose }: AIDetailModalProps) {
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (ai) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [ai]);

  return (
    <AnimatePresence>
      {ai && (
        <>
          {/* Backdrop */}
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(8px)",
              zIndex: 100,
            }}
          />

          {/* Modal panel */}
          <motion.div
            key="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${ai.name} details`}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "min(760px, 95vw)",
              maxHeight: "90dvh",
              overflowY: "auto",
              background: "#111111",
              border: `1px solid ${ai.color}30`,
              borderRadius: 24,
              zIndex: 101,
              boxShadow: `0 40px 120px rgba(0,0,0,0.7), 0 0 80px ${ai.color}15`,
            }}
          >
            {/* Brand top bar */}
            <div
              style={{
                height: 3,
                background: `linear-gradient(90deg, ${ai.color}, #8B5CF6)`,
                borderRadius: "24px 24px 0 0",
              }}
            />

            {/* Content */}
            <div style={{ padding: "32px 36px" }}>

              {/* Header */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  {/* Logo */}
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 18,
                      background: `${ai.color}18`,
                      border: `1.5px solid ${ai.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 30,
                      fontFamily: "Space Grotesk, sans-serif",
                      fontWeight: 700,
                      color: ai.color,
                      boxShadow: `0 0 30px ${ai.color}25`,
                    }}
                  >
                    {ai.name.charAt(0)}
                  </div>
                  <div>
                    <h2
                      style={{
                        fontFamily: "Space Grotesk, sans-serif",
                        fontSize: 26,
                        fontWeight: 700,
                        color: "#ffffff",
                        margin: 0,
                        lineHeight: 1.1,
                      }}
                    >
                      {ai.name}
                    </h2>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#606060", margin: "4px 0 0" }}>
                      by {ai.company} · {ai.launchYear}
                    </p>
                  </div>
                </div>

                {/* Close button */}
                <button
                  id="modal-close-btn"
                  aria-label="Close modal"
                  onClick={onClose}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.12)",
                    background: "transparent",
                    color: "#808080",
                    fontSize: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "none",
                    transition: "background 0.2s, color 0.2s",
                    flexShrink: 0,
                    marginTop: 4,
                  }}
                  className="hover:bg-white/10 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Description */}
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#B0B0B0", lineHeight: 1.7, marginBottom: 28 }}>
                {ai.description}
              </p>

              {/* 2-col grid: Strengths + Limitations */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 24,
                  marginBottom: 28,
                }}
                className="max-sm:grid-cols-1"
              >
                <div>
                  <h4 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#00D084", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
                    Strengths
                  </h4>
                  <ul style={{ padding: 0, margin: 0 }}>
                    {ai.strengths.map((s) => <ListItem key={s} text={s} type="strength" />)}
                  </ul>
                </div>
                <div>
                  <h4 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#FF4D67", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
                    Limitations
                  </h4>
                  <ul style={{ padding: 0, margin: 0 }}>
                    {ai.limitations.map((l) => <ListItem key={l} text={l} type="limitation" />)}
                  </ul>
                </div>
              </div>

              {/* Pricing */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                  marginBottom: 28,
                }}
                className="max-sm:grid-cols-1"
              >
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: 12,
                    background: "rgba(0,208,132,0.06)",
                    border: "1px solid rgba(0,208,132,0.15)",
                  }}
                >
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#00D084", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, fontWeight: 600 }}>Free Plan</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#B0B0B0", lineHeight: 1.5, margin: 0 }}>{ai.pricing.free}</p>
                </div>
                {ai.pricing.paid && (
                  <div
                    style={{
                      padding: "14px 16px",
                      borderRadius: 12,
                      background: `${ai.color}08`,
                      border: `1px solid ${ai.color}20`,
                    }}
                  >
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: ai.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, fontWeight: 600 }}>Paid Plan</p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#B0B0B0", lineHeight: 1.5, margin: 0 }}>{ai.pricing.paid}</p>
                  </div>
                )}
                {ai.pricing.contextWindow && (
                  <div
                    style={{
                      padding: "14px 16px",
                      borderRadius: 12,
                      background: "rgba(139,92,246,0.06)",
                      border: "1px solid rgba(139,92,246,0.15)",
                    }}
                  >
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#8B5CF6", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, fontWeight: 600 }}>Context Window</p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#B0B0B0", margin: 0 }}>{ai.pricing.contextWindow}</p>
                  </div>
                )}
              </div>

              {/* Performance scores */}
              <h4 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
                Performance (Editorial Estimates)
              </h4>
              <div
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 32px" }}
                className="max-sm:grid-cols-1"
              >
                {COMPARISON_METRICS.map((m) => (
                  <ScoreBar
                    key={m.key}
                    label={m.label}
                    value={ai.scores[m.key as keyof typeof ai.scores]}
                    color={ai.color}
                  />
                ))}
              </div>

              {/* Best for */}
              {ai.bestFor.length > 0 && (
                <div style={{ marginTop: 24, marginBottom: 28 }}>
                  <h4 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 13, fontWeight: 600, color: "#606060", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
                    Best For
                  </h4>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {ai.bestFor.map((use) => (
                      <span
                        key={use}
                        style={{
                          padding: "5px 12px",
                          borderRadius: 999,
                          background: `${ai.color}10`,
                          border: `1px solid ${ai.color}25`,
                          fontFamily: "Inter, sans-serif",
                          fontSize: 12,
                          color: ai.color,
                        }}
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Visit button */}
              <a
                href={ai.website}
                id={`modal-visit-${ai.id}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${ai.name} official website`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  width: "100%",
                  padding: "16px",
                  borderRadius: 14,
                  background: `linear-gradient(135deg, ${ai.color}, #8B5CF6)`,
                  color: "#000",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  textDecoration: "none",
                  cursor: "none",
                  transition: "opacity 0.2s, transform 0.2s",
                  boxShadow: `0 8px 32px ${ai.color}30`,
                }}
                className="hover:opacity-90 hover:-translate-y-0.5"
              >
                Visit Official Website
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M7 17L17 7M7 7h10v10"/>
                </svg>
              </a>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
