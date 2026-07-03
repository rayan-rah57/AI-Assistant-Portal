"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CATEGORIES, type Category, CATEGORY_ICONS } from "@/lib/constants";

interface CategoryFilterProps {
  active: Category;
  onChange: (category: Category) => void;
}

/**
 * CategoryFilter
 * Horizontally-scrollable pill buttons.
 * Active pill has gradient fill + glow.
 * Framer Motion layout animation for the active indicator.
 */
export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    el?.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll, { passive: true });
    return () => {
      el?.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  return (
    <div
      style={{ position: "relative", width: "100%", marginBottom: 48 }}
      role="group"
      aria-label="Filter AI assistants by category"
    >
      {/* Left fade */}
      {canScrollLeft && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 48,
            background: "linear-gradient(to right, #050505, transparent)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
      )}
      {/* Right fade */}
      {canScrollRight && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: 48,
            background: "linear-gradient(to left, #050505, transparent)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
      )}

      <div
        ref={scrollRef}
        className="no-scrollbar"
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 4,
          paddingLeft: 2,
          paddingRight: 2,
        }}
      >
        {CATEGORIES.map((category) => {
          const isActive = category === active;
          const iconPath = CATEGORY_ICONS[category];

          return (
            <motion.button
              key={category}
              id={`filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
              aria-pressed={isActive}
              onClick={() => onChange(category)}
              whileTap={{ scale: 0.95 }}
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                whiteSpace: "nowrap",
                padding: "8px 18px",
                borderRadius: 999,
                fontFamily: "Inter, sans-serif",
                fontSize: 13,
                fontWeight: isActive ? 600 : 500,
                cursor: "none",
                border: "none",
                transition: "color 0.25s ease",
                color: isActive ? "#000" : "#808080",
                background: "transparent",
                flexShrink: 0,
              }}
              className={isActive ? "" : "hover:text-white"}
            >
              {/* Active background */}
              {isActive && (
                <motion.span
                  layoutId="category-active-bg"
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 999,
                    background: "linear-gradient(135deg, #6EE7FF, #8B5CF6)",
                    boxShadow: "0 0 20px rgba(110,231,255,0.35)",
                  }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}

              {/* Inactive background */}
              {!isActive && (
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 999,
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.03)",
                    transition: "border-color 0.2s, background 0.2s",
                  }}
                  className="group-hover:border-white/20"
                />
              )}

              {/* Icon SVG */}
              {iconPath && (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ position: "relative", zIndex: 1 }}
                  aria-hidden="true"
                >
                  <path d={iconPath} />
                </svg>
              )}

              <span style={{ position: "relative", zIndex: 1 }}>{category}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
