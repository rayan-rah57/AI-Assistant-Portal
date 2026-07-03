"use client";

import { AnimatePresence } from "framer-motion";
import { AIAssistant } from "@/data/ai";
import AICard from "./AICard";

interface AIGridProps {
  items: AIAssistant[];
  onCardClick: (ai: AIAssistant) => void;
}

/**
 * AIGrid
 * Responsive masonry-style grid with AnimatePresence for smooth
 * enter/exit transitions when search/filter changes.
 */
export default function AIGrid({ items, onCardClick }: AIGridProps) {
  if (items.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 0",
          color: "#404040",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div style={{ fontSize: 48, marginBottom: 16 }} aria-hidden="true">⊘</div>
        <p style={{ fontSize: 16, color: "#606060" }}>No AI assistants match your search.</p>
        <p style={{ fontSize: 13, color: "#404040", marginTop: 8 }}>Try a different keyword or category.</p>
      </div>
    );
  }

  return (
    <div
      role="list"
      aria-label={`${items.length} AI assistants`}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: 24,
      }}
    >
      <AnimatePresence mode="popLayout">
        {items.map((ai, index) => (
          <div key={ai.id} role="listitem">
            <AICard ai={ai} index={index} onClick={onCardClick} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
