"use client";

import { useEffect, useRef } from "react";

/**
 * MouseGlow
 * A soft radial glow that follows the user's cursor.
 * Uses a CSS custom property approach — single div, no React re-renders.
 */
export default function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pos = useRef({ x: -400, y: -400 });
  const current = useRef({ x: -400, y: -400 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    // Smooth lerp loop — no React state = no re-renders
    const tick = () => {
      const lerpFactor = 0.08;
      current.current.x += (pos.current.x - current.current.x) * lerpFactor;
      current.current.y += (pos.current.y - current.current.y) * lerpFactor;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${current.current.x - 300}px, ${current.current.y - 300}px)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1,
        pointerEvents: "none",
        width: 600,
        height: 600,
        willChange: "transform",
      }}
    >
      <div
        ref={glowRef}
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(110,231,255,0.07) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
