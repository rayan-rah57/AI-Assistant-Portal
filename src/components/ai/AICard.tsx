"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { AITool } from "@/data/ai-tools";
import { LS_FAVORITES_KEY } from "@/lib/constants";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface AICardProps {
  ai: AITool;
  index: number;
  onClick: (ai: AITool) => void;
}

// ── AI Logo display ────────────────────────────────────────────
// Uses a styled initial as a fallback — looks premium without needing SVG files.

function AILogo({ ai }: { ai: AITool }) {
  const initial = ai.name.charAt(0).toUpperCase();
  return (
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: 12,
        background: `${ai.accentColor}18`,
        border: `1px solid ${ai.accentColor}30`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        fontSize: 22,
        fontFamily: "Space Grotesk, sans-serif",
        fontWeight: 700,
        color: ai.accentColor,
        boxShadow: `0 0 20px ${ai.accentColor}20`,
      }}
    >
      {initial}
    </div>
  );
}

// ── Favorite button ────────────────────────────────────────────

function FavoriteButton({
  id,
  isFav,
  onToggle,
}: {
  id: string;
  isFav: boolean;
  onToggle: (e: React.MouseEvent) => void;
}) {
  return (
    <motion.button
      id={`fav-${id}`}
      aria-label={isFav ? `Remove ${id} from favorites` : `Add ${id} to favorites`}
      aria-pressed={isFav}
      onClick={onToggle}
      whileTap={{ scale: 0.8 }}
      style={{
        width: 34,
        height: 34,
        borderRadius: "50%",
        border: "1px solid rgba(255,255,255,0.1)",
        background: isFav ? "rgba(255,77,103,0.12)" : "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "none",
        color: isFav ? "#FF4D67" : "#606060",
        transition: "color 0.2s, background 0.2s, border-color 0.2s",
        flexShrink: 0,
      }}
      className={isFav ? "" : "hover:text-[#FF4D67] hover:border-[#FF4D67]/30"}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    </motion.button>
  );
}

// ── Main AICard ────────────────────────────────────────────────

export default function AICard({ ai, index, onClick }: AICardProps) {
  const [favorites, setFavorites] = useLocalStorage<string[]>(LS_FAVORITES_KEY, []);
  const isFav = favorites.includes(ai.id);
  const [hovered, setHovered] = useState(false);

  const toggleFav = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setFavorites((prev) =>
        prev.includes(ai.id) ? prev.filter((id) => id !== ai.id) : [...prev, ai.id]
      );
    },
    [ai.id, setFavorites]
  );

  // Staggered float offsets per card
  const floatDelay = (index % 5) * 0.4;
  const floatDuration = 3.5 + (index % 3) * 0.5;

  // Custom Pricing styling
  const pricingColors: Record<string, { bg: string; border: string; text: string; dot: string }> = {
    "Free": { bg: "rgba(0,208,132,0.08)", border: "rgba(0,208,132,0.2)", text: "#00D084", dot: "#00D084" },
    "Freemium": { bg: "rgba(110,231,255,0.08)", border: "rgba(110,231,255,0.2)", text: "#6EE7FF", dot: "#6EE7FF" },
    "Paid": { bg: "rgba(244,63,94,0.08)", border: "rgba(244,63,94,0.2)", text: "#F43F5E", dot: "#F43F5E" },
    "Open Source": { bg: "rgba(139,92,246,0.08)", border: "rgba(139,92,246,0.2)", text: "#8B5CF6", dot: "#8B5CF6" }
  };
  const pricingStyle = pricingColors[ai.pricing] || pricingColors["Free"];

  return (
    <motion.article
      key={ai.id}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onClick(ai)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`${ai.name} by ${ai.company} — click to view details`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick(ai)}
      style={{
        position: "relative",
        borderRadius: 20,
        background: hovered
          ? "rgba(255,255,255,0.06)"
          : "rgba(23,23,23,0.85)",
        border: hovered
          ? `1px solid ${ai.accentColor}50`
          : "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        padding: "24px",
        cursor: "none",
        overflow: "hidden",
        transition:
          "background 0.3s ease, border-color 0.3s ease, box-shadow 0.4s ease, transform 0.3s cubic-bezier(0.16,1,0.3,1)",
        transform: hovered ? "translateY(-6px) scale(1.02)" : "translateY(0) scale(1)",
        boxShadow: hovered
          ? `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${ai.accentColor}25`
          : "0 4px 24px rgba(0,0,0,0.3)",
        animation: `float-card ${floatDuration}s ease-in-out ${floatDelay}s infinite alternate`,
        willChange: "transform",
      }}
    >
      {/* Brand color top line */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${ai.accentColor}, transparent)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Glow orb behind card on hover */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -40,
          right: -40,
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: `${ai.accentColor}12`,
          filter: "blur(30px)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.4s ease",
          pointerEvents: "none",
        }}
      />

      {/* Header row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <AILogo ai={ai} />
          <div>
            <h3
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: 17,
                fontWeight: 700,
                color: "#ffffff",
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              {ai.name}
            </h3>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 12,
                color: "#606060",
                margin: 0,
                marginTop: 2,
              }}
            >
              {ai.company}
            </p>
          </div>
        </div>
        <FavoriteButton id={ai.id} isFav={isFav} onToggle={toggleFav} />
      </div>

      {/* Subcategory tagline */}
      <p
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 12,
          fontWeight: 600,
          color: ai.accentColor,
          margin: "0 0 8px",
          letterSpacing: "0.01em",
        }}
      >
        {ai.subCategory}
      </p>

      {/* Short Description */}
      <p
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 13,
          color: "#808080",
          lineHeight: 1.6,
          margin: "0 0 16px",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          height: 42,
        }}
      >
        {ai.shortDescription}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20, height: 26, overflow: "hidden" }}>
        <span
          style={{
            padding: "3px 10px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            fontFamily: "Inter, sans-serif",
            fontSize: 11,
            color: "#808080",
          }}
        >
          {ai.category}
        </span>
        {ai.tags.slice(0, 2).map((t) => (
          <span
            key={t}
            style={{
              padding: "3px 10px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.05)",
              fontFamily: "Inter, sans-serif",
              fontSize: 11,
              color: "#606060",
            }}
          >
            #{t}
          </span>
        ))}
      </div>

      {/* Footer row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Pricing badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 10px",
            borderRadius: 999,
            background: pricingStyle.bg,
            border: `1px solid ${pricingStyle.border}`,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: pricingStyle.dot }} />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: pricingStyle.text, fontWeight: 500 }}>
            {ai.pricing}
          </span>
        </div>

        {/* Visit button */}
        <a
          href={ai.website}
          id={`visit-${ai.id}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${ai.name} official website`}
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "7px 16px",
            borderRadius: 999,
            background: `${ai.accentColor}15`,
            border: `1px solid ${ai.accentColor}40`,
            color: ai.accentColor,
            fontFamily: "Inter, sans-serif",
            fontSize: 12,
            fontWeight: 600,
            textDecoration: "none",
            cursor: "none",
            transition: "background 0.2s, border-color 0.2s",
          }}
          className={`hover:bg-[${ai.accentColor}]/20`}
        >
          Visit
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M7 17L17 7M7 7h10v10"/>
          </svg>
        </a>
      </div>

      <style>{`
        @keyframes float-card {
          0%   { margin-top: 0px; }
          100% { margin-top: -8px; }
        }
      `}</style>
    </motion.article>
  );
}
