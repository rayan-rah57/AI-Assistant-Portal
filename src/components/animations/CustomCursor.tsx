"use client";

import { useEffect, useRef, useState } from "react";

/**
 * CustomCursor
 * Replaces the native OS cursor with a glowing orb.
 * - Inner dot: snaps instantly to cursor
 * - Outer ring: lags behind with lerp (smooth trail)
 * - Enlarges on interactive elements (a, button, [role=button])
 * - Hides on touch devices (reverts to native cursor)
 * - Fully cleaned up on unmount
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const mouse = useRef({ x: -200, y: -200 });
  const ring = useRef({ x: -200, y: -200 });
  const isHovering = useRef(false);
  const isVisible = useRef(false);

  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Don't render on touch-only devices
    if (window.matchMedia("(hover: none)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const LERP = 0.12;

    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };

      if (!isVisible.current) {
        isVisible.current = true;
        ring.current = { x: e.clientX, y: e.clientY };
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }
    };

    const onMouseEnterInteractive = () => {
      isHovering.current = true;
      if (ringRef.current) {
        ringRef.current.style.width = "48px";
        ringRef.current.style.height = "48px";
        ringRef.current.style.borderColor = "rgba(110,231,255,0.6)";
        ringRef.current.style.background = "rgba(110,231,255,0.06)";
      }
    };

    const onMouseLeaveInteractive = () => {
      isHovering.current = false;
      if (ringRef.current) {
        ringRef.current.style.width = "32px";
        ringRef.current.style.height = "32px";
        ringRef.current.style.borderColor = "rgba(110,231,255,0.35)";
        ringRef.current.style.background = "transparent";
      }
    };

    const onMouseLeaveWindow = () => {
      isVisible.current = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    // Attach hover listeners to all interactive elements
    const interactiveSelector = "a, button, [role='button'], input, select, textarea, label, [tabindex]";

    const attachListeners = () => {
      document.querySelectorAll<HTMLElement>(interactiveSelector).forEach((el) => {
        el.addEventListener("mouseenter", onMouseEnterInteractive);
        el.addEventListener("mouseleave", onMouseLeaveInteractive);
      });
    };
    attachListeners();

    // MutationObserver to handle dynamically added elements
    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    // RAF loop for smooth ring lerp
    const tick = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * LERP;
      ring.current.y += (mouse.current.y - ring.current.y) * LERP;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.current.x - 4}px, ${mouse.current.y - 4}px)`;
      }
      if (ringRef.current) {
        const size = isHovering.current ? 48 : 32;
        ringRef.current.style.transform = `translate(${ring.current.x - size / 2}px, ${ring.current.y - size / 2}px)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeaveWindow);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Inner dot — snaps to cursor */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#6EE7FF",
          boxShadow: "0 0 10px 2px rgba(110,231,255,0.8)",
          zIndex: 9999,
          pointerEvents: "none",
          opacity: 0,
          transition: "opacity 0.3s ease",
          willChange: "transform",
        }}
      />

      {/* Outer ring — lags with lerp */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: "1px solid rgba(110,231,255,0.35)",
          background: "transparent",
          zIndex: 9998,
          pointerEvents: "none",
          opacity: 0,
          transition:
            "opacity 0.3s ease, width 0.25s cubic-bezier(0.16,1,0.3,1), height 0.25s cubic-bezier(0.16,1,0.3,1), background 0.25s ease, border-color 0.25s ease",
          willChange: "transform",
          backdropFilter: "blur(2px)",
        }}
      />
    </>
  );
}
