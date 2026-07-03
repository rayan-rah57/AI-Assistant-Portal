"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import HeroText from "./HeroText";
import ScrollIndicator from "./ScrollIndicator";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ── Animated badge ─────────────────────────────────────────────

function LiveBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "7px 18px",
        borderRadius: 999,
        border: "1px solid rgba(110,231,255,0.25)",
        background: "rgba(110,231,255,0.06)",
        backdropFilter: "blur(10px)",
        marginBottom: 32,
      }}
    >
      {/* Pulsing green dot */}
      <span
        style={{
          position: "relative",
          display: "inline-flex",
          width: 8,
          height: 8,
        }}
      >
        <span
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: "#00D084",
            opacity: 0.6,
            animation: "pulse-ring 2s ease-in-out infinite",
          }}
        />
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#00D084",
            display: "block",
            boxShadow: "0 0 6px rgba(0,208,132,0.8)",
          }}
        />
      </span>
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 13,
          fontWeight: 500,
          color: "#6EE7FF",
          letterSpacing: "0.01em",
        }}
      >
        13 AI assistants · All free to use
      </span>

      <style>{`
        @keyframes pulse-ring {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50%        { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </motion.div>
  );
}

// ── Stat chips ──────────────────────────────────────────────────

const HERO_CHIPS = [
  { value: "13+",   label: "AI Models" },
  { value: "100%",  label: "Free Access" },
  { value: "0",     label: "Sign-ups" },
];

function HeroChips({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 1.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: "flex",
        gap: 12,
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: 16,
      }}
    >
      {HERO_CHIPS.map((chip) => (
        <div
          key={chip.value}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "10px 20px",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
            backdropFilter: "blur(10px)",
            minWidth: 80,
          }}
        >
          <span
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontSize: 22,
              fontWeight: 700,
              background: "linear-gradient(135deg, #6EE7FF, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              lineHeight: 1.2,
            }}
          >
            {chip.value}
          </span>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 11,
              color: "#606060",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginTop: 2,
            }}
          >
            {chip.label}
          </span>
        </div>
      ))}
    </motion.div>
  );
}

// ── Decorative grid lines ─────────────────────────────────────

function HeroDecoration() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {/* Top center radial glow */}
      <div
        style={{
          position: "absolute",
          top: "-30%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "120vw",
          height: "100vh",
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(110,231,255,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      {/* Bottom fade to dark */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "30%",
          background:
            "linear-gradient(to bottom, transparent, #050505)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

// ── Main HeroSection ──────────────────────────────────────────

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle parallax on scroll — only on desktop
  useEffect(() => {
    if (prefersReducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const onScroll = () => {
      const y = window.scrollY * 0.25;
      section.style.setProperty("--hero-parallax", `${y}px`);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Hero — The AI Universe"
      style={{
        position: "relative",
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "120px 32px 80px",
        overflow: "hidden",
      }}
    >
      <HeroDecoration />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
          maxWidth: 900,
          width: "100%",
          // Subtle parallax via CSS variable
          transform: prefersReducedMotion
            ? "none"
            : "translateY(calc(var(--hero-parallax, 0px) * -1))",
          willChange: "transform",
        }}
      >
        {/* Live badge */}
        <LiveBadge />

        {/* Main headline */}
        <h1
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: "clamp(52px, 9vw, 110px)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.02,
            marginBottom: 28,
            perspective: "800px",
          }}
        >
          {/* "The AI" — slide up and reveal */}
          <motion.span
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: "block",
              color: "#ffffff",
              textShadow: "0 0 30px rgba(255,255,255,0.15)",
            }}
          >
            The AI
          </motion.span>

          {/* "Universe" — gradient, shifting, slide up and reveal */}
          <motion.span
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: "block",
              background: "linear-gradient(135deg, #6EE7FF 10%, #8B5CF6 60%, #6EE7FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              backgroundSize: "200% 100%",
              animation: prefersReducedMotion
                ? "none"
                : "gradient-shift 6s ease infinite",
              filter: "drop-shadow(0 0 40px rgba(110,231,255,0.25))",
            }}
          >
            Universe
          </motion.span>
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: prefersReducedMotion ? 0 : 1.4,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "clamp(16px, 2.2vw, 22px)",
            color: "#B0B0B0",
            maxWidth: 560,
            lineHeight: 1.7,
            marginBottom: 44,
          }}
        >
          One portal to access the world&apos;s most powerful AI assistants.
          Discover, compare, and launch — all for free.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: prefersReducedMotion ? 0 : 1.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: 56,
          }}
        >
          {/* Primary CTA */}
          <a
            href="#explore"
            id="hero-explore-btn"
            aria-label="Explore AI assistants"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "16px 36px",
              background: "linear-gradient(135deg, #6EE7FF, #8B5CF6)",
              color: "#000",
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: 15,
              borderRadius: 999,
              textDecoration: "none",
              cursor: "none",
              transition: "transform 0.2s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s ease",
              boxShadow: "0 0 40px rgba(110,231,255,0.25), 0 8px 32px rgba(0,0,0,0.3)",
              position: "relative",
              overflow: "hidden",
            }}
            className="hover:-translate-y-0.5 hover:shadow-[0_0_60px_rgba(110,231,255,0.4),0_16px_48px_rgba(0,0,0,0.4)]"
          >
            <span>Explore AI</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 3l5 5-5 5M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          {/* Ghost CTA */}
          <a
            href="https://chat.openai.com"
            id="hero-launch-btn"
            aria-label="Launch ChatGPT — an AI assistant"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "15px 35px",
              background: "rgba(255,255,255,0.04)",
              color: "#ffffff",
              fontFamily: "Inter, sans-serif",
              fontWeight: 600,
              fontSize: 15,
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.15)",
              textDecoration: "none",
              cursor: "none",
              backdropFilter: "blur(10px)",
              transition: "background 0.2s, border-color 0.3s, transform 0.2s cubic-bezier(0.16,1,0.3,1)",
            }}
            className="hover:bg-white/10 hover:border-[#6EE7FF]/40 hover:-translate-y-0.5"
          >
            <span>⚡ Launch Now</span>
          </a>
        </motion.div>

        {/* Stat chips */}
        <HeroChips prefersReducedMotion={prefersReducedMotion} />
      </div>

      {/* Scroll indicator — pinned to bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: prefersReducedMotion ? 0 : 2.2 }}
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
        }}
      >
        <ScrollIndicator />
      </motion.div>

      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50%        { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
}
