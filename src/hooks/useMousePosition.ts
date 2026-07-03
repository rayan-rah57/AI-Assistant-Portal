"use client";

import { useState, useEffect, useRef } from "react";

export interface MousePosition {
  x: number;
  y: number;
  normalizedX: number; // -1 to 1 from center
  normalizedY: number; // -1 to 1 from center
}

/**
 * Tracks mouse position with normalized values for parallax effects.
 */
export function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });

  const rafRef = useRef<number | null>(null);
  const rawPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      rawPos.current = { x: e.clientX, y: e.clientY };
    };

    const tick = () => {
      setPosition({
        x: rawPos.current.x,
        y: rawPos.current.y,
        normalizedX: (rawPos.current.x / window.innerWidth) * 2 - 1,
        normalizedY: (rawPos.current.y / window.innerHeight) * 2 - 1,
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return position;
}
