"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { AITool } from "@/data/ai-tools";
import AICard from "./AICard";

interface AIGridProps {
  items: AITool[];
  onCardClick: (ai: AITool) => void;
}

/**
 * AIGrid
 * Responsive grid featuring infinite scroll windowing
 * to optimize rendering performance for 100+ database listings.
 */
export default function AIGrid({ items, onCardClick }: AIGridProps) {
  const [visibleCount, setVisibleCount] = useState(12);
  const observerRef = useRef<HTMLDivElement>(null);

  // Reset pagination if search list contents filter changes
  useEffect(() => {
    setVisibleCount(12);
  }, [items]);

  // Infinite scroll observer trigger
  useEffect(() => {
    if (visibleCount >= items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + 12, items.length));
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    );

    const target = observerRef.current;
    if (target) {
      observer.observe(target);
    }

    return () => {
      if (target) {
        observer.unobserve(target);
      }
    };
  }, [visibleCount, items.length]);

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
        <p style={{ fontSize: 16, color: "#606060" }}>No AI tools match your search criteria.</p>
        <p style={{ fontSize: 13, color: "#404040", marginTop: 8 }}>Try resetting the filters or keyword queries.</p>
      </div>
    );
  }

  const visibleItems = items.slice(0, visibleCount);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div
        role="list"
        aria-label={`${items.length} AI tools`}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 24,
        }}
      >
        <AnimatePresence mode="popLayout">
          {visibleItems.map((ai, index) => (
            <div key={ai.id} role="listitem">
              <AICard ai={ai} index={index} onClick={onCardClick} />
            </div>
          ))}
        </AnimatePresence>
      </div>

      {/* Loading Trigger Element */}
      {visibleCount < items.length && (
        <div
          ref={observerRef}
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "32px 0 16px",
            color: "#606060",
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: 13,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span className="animate-pulse">Scanning Universe for more links...</span>
        </div>
      )}
    </div>
  );
}
