"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroTextProps {
  text: string;
  /** "chars" splits each letter, "words" splits each word */
  splitBy?: "chars" | "words";
  delay?: number;          // seconds before animation starts
  duration?: number;       // seconds per character/word
  stagger?: number;        // seconds between each item
  className?: string;
  style?: React.CSSProperties;
  as?: React.ElementType;
}

/**
 * HeroText
 * Splits text into characters or words and reveals them one by one
 * using CSS animations (no GSAP premium plugin required).
 * Falls back to instant visibility on prefers-reduced-motion.
 */
export default function HeroText({
  text,
  splitBy = "chars",
  delay = 0,
  duration = 0.06,
  stagger = 0.03,
  className,
  style,
  as: Tag = "span",
}: HeroTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  const items = splitBy === "chars"
    ? text.split("")
    : text.split(" ");

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) return;
    const spans = containerRef.current.querySelectorAll<HTMLSpanElement>("[data-char]");
    spans.forEach((span, i) => {
      span.style.animationDelay = `${delay + i * stagger}s`;
      span.style.animationDuration = `${duration + 0.4}s`;
    });
  }, [delay, stagger, duration, prefersReducedMotion]);

  return (
    <Tag ref={containerRef} className={className} style={style} aria-label={text}>
      {items.map((item, i) => (
        <span
          key={i}
          data-char
          aria-hidden="true"
          style={{
            display: "inline-block",
            opacity: prefersReducedMotion ? 1 : 0,
            animation: prefersReducedMotion
              ? "none"
              : "hero-char-reveal 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
            willChange: "opacity, transform",
          }}
        >
          {item === " " ? "\u00A0" : item}
          {/* Re-add space after each word if splitting by words */}
          {splitBy === "words" && i < items.length - 1 ? "\u00A0" : ""}
        </span>
      ))}

      <style>{`
        @keyframes hero-char-reveal {
          0%   { opacity: 0; transform: translateY(24px) rotateX(-20deg); }
          100% { opacity: 1; transform: translateY(0) rotateX(0deg); }
        }
      `}</style>
    </Tag>
  );
}
