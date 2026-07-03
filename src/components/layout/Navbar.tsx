"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS, SITE_NAME } from "@/lib/constants";
import { useScrolled } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";

// ── Logo ─────────────────────────────────────────────────────

function Logo() {
  return (
    <Link
      href="#home"
      id="navbar-logo"
      aria-label="AI Nexus — home"
      className="flex items-center gap-2 group"
    >
      {/* Animated orb */}
      <span
        aria-hidden="true"
        style={{
          display: "inline-flex",
          width: 32,
          height: 32,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #6EE7FF, #8B5CF6)",
          boxShadow: "0 0 20px rgba(110,231,255,0.4)",
          alignItems: "center",
          justifyContent: "center",
          transition: "box-shadow 0.3s ease, transform 0.3s ease",
        }}
        className="group-hover:scale-110"
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#050505",
            display: "block",
          }}
        />
      </span>

      <span
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontWeight: 700,
          fontSize: 20,
          letterSpacing: "-0.02em",
          background: "linear-gradient(135deg, #ffffff 60%, #6EE7FF)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {SITE_NAME}
      </span>
    </Link>
  );
}

// ── Desktop Nav Links ────────────────────────────────────────

function NavLinks({ onClose }: { onClose?: () => void }) {
  return (
    <>
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          id={`nav-${item.label.toLowerCase()}`}
          onClick={onClose}
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 500,
            fontSize: 14,
            color: "#B0B0B0",
            position: "relative",
            padding: "4px 0",
            letterSpacing: "0.01em",
            transition: "color 0.2s ease",
          }}
          className="nav-link group hover:text-white"
        >
          {item.label}
          {/* Underline reveal on hover */}
          <span
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              height: 1,
              width: 0,
              background: "linear-gradient(90deg, #6EE7FF, #8B5CF6)",
              borderRadius: 2,
              transition: "width 0.3s cubic-bezier(0.16,1,0.3,1)",
            }}
            className="group-hover:w-full"
            aria-hidden="true"
          />
        </Link>
      ))}
    </>
  );
}

// ── CTA Button ───────────────────────────────────────────────

function LaunchCTA({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="https://chat.openai.com"
      target="_blank"
      rel="noopener noreferrer"
      id="navbar-launch-btn"
      aria-label="Launch an AI assistant"
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "9px 22px",
        background: "linear-gradient(135deg, #6EE7FF, #8B5CF6)",
        color: "#000",
        fontFamily: "Inter, sans-serif",
        fontWeight: 600,
        fontSize: 13,
        borderRadius: 999,
        border: "none",
        textDecoration: "none",
        transition: "opacity 0.2s ease, transform 0.2s ease, box-shadow 0.3s ease",
        boxShadow: "0 0 20px rgba(110,231,255,0.2)",
        whiteSpace: "nowrap",
      }}
      className="hover:opacity-90 hover:-translate-y-px hover:shadow-[0_0_35px_rgba(110,231,255,0.4)]"
    >
      <span aria-hidden="true">⚡</span>
      Launch Now
    </a>
  );
}

// ── Mobile Drawer ────────────────────────────────────────────

function MobileDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(4px)",
              zIndex: 49,
            }}
          />

          {/* Drawer panel */}
          <motion.div
            key="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "min(320px, 80vw)",
              background: "#0D0D0D",
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              zIndex: 50,
              display: "flex",
              flexDirection: "column",
              padding: "80px 32px 40px",
              gap: 0,
            }}
          >
            {/* Close button */}
            <button
              id="mobile-menu-close"
              aria-label="Close navigation menu"
              onClick={onClose}
              style={{
                position: "absolute",
                top: 20,
                right: 20,
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.1)",
                background: "transparent",
                color: "#B0B0B0",
                fontSize: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "none",
                transition: "background 0.2s, color 0.2s",
              }}
              className="hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>

            {/* Nav links — staggered */}
            <nav aria-label="Mobile navigation">
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                {NAV_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      style={{
                        display: "block",
                        padding: "14px 0",
                        fontFamily: "Space Grotesk, sans-serif",
                        fontWeight: 600,
                        fontSize: 24,
                        color: "#B0B0B0",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                        transition: "color 0.2s",
                      }}
                      className="hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </nav>

            {/* CTA at bottom */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.3 }}
              style={{ marginTop: 40 }}
            >
              <LaunchCTA onClick={onClose} />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ── Hamburger Icon ───────────────────────────────────────────

function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <span
        style={{
          display: "block",
          width: 22,
          height: 2,
          background: "white",
          borderRadius: 2,
          transition: "transform 0.3s ease, opacity 0.3s ease",
          transformOrigin: "center",
          transform: isOpen ? "rotate(45deg) translate(4px, 5px)" : "none",
        }}
      />
      <span
        style={{
          display: "block",
          width: 22,
          height: 2,
          background: "white",
          borderRadius: 2,
          transition: "opacity 0.3s ease",
          opacity: isOpen ? 0 : 1,
        }}
      />
      <span
        style={{
          display: "block",
          width: 22,
          height: 2,
          background: "white",
          borderRadius: 2,
          transition: "transform 0.3s ease, opacity 0.3s ease",
          transformOrigin: "center",
          transform: isOpen ? "rotate(-45deg) translate(4px, -5px)" : "none",
        }}
      />
    </span>
  );
}

// ── Main Navbar ───────────────────────────────────────────────

export default function Navbar() {
  const scrolled = useScrolled(40);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <motion.header
        ref={navRef}
        id="navbar"
        role="banner"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 40,
          height: 72,
          display: "flex",
          alignItems: "center",
          transition: "background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
          background: mounted && scrolled
            ? "rgba(5,5,5,0.85)"
            : "transparent",
          backdropFilter: mounted && scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: mounted && scrolled ? "blur(20px)" : "none",
          borderBottom: mounted && scrolled
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid transparent",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Logo />

          {/* Desktop Nav — center */}
          <nav
            aria-label="Main navigation"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 36,
            }}
            className="hidden md:flex"
          >
            <NavLinks />
          </nav>

          {/* CTA — right */}
          <div className="hidden md:flex items-center gap-4">
            <LaunchCTA />
          </div>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-toggle"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMobileOpen((v) => !v)}
            className={cn(
              "md:hidden flex items-center justify-center",
              "w-10 h-10 rounded-full border border-white/10",
              "bg-transparent hover:bg-white/10 transition-colors"
            )}
            style={{ cursor: "none" }}
          >
            <HamburgerIcon isOpen={mobileOpen} />
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <div id="mobile-drawer">
        <MobileDrawer
          isOpen={mobileOpen}
          onClose={() => setMobileOpen(false)}
        />
      </div>
    </>
  );
}
