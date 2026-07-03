"use client";

import { useEffect, useRef } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/**
 * SearchBar
 * Instant search with 150ms debounce.
 * Cmd/Ctrl+K keyboard shortcut to focus.
 * Animated expand/glow on focus.
 */
export default function SearchBar({
  value,
  onChange,
  placeholder = "Search AI assistants...",
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut: Ctrl/Cmd + K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onChange(value), 150);
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 560,
        margin: "0 auto 32px",
      }}
    >
      {/* Search icon */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 18,
          top: "50%",
          transform: "translateY(-50%)",
          color: "#606060",
          display: "flex",
          alignItems: "center",
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </span>

      <input
        ref={inputRef}
        id="ai-search"
        type="search"
        aria-label="Search AI assistants by name, category, or capability"
        placeholder={placeholder}
        defaultValue={value}
        onChange={handleChange}
        style={{
          width: "100%",
          height: 52,
          paddingLeft: 50,
          paddingRight: 110,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 999,
          color: "#ffffff",
          fontFamily: "Inter, sans-serif",
          fontSize: 15,
          outline: "none",
          transition: "border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease",
          cursor: "none",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "rgba(110,231,255,0.4)";
          e.target.style.background = "rgba(110,231,255,0.04)";
          e.target.style.boxShadow = "0 0 0 4px rgba(110,231,255,0.08), 0 4px 24px rgba(0,0,0,0.3)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "rgba(255,255,255,0.1)";
          e.target.style.background = "rgba(255,255,255,0.04)";
          e.target.style.boxShadow = "none";
        }}
      />

      {/* Keyboard shortcut hint */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          right: 16,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          gap: 4,
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        {["⌘", "K"].map((key) => (
          <kbd
            key={key}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "2px 6px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 6,
              fontFamily: "Inter, sans-serif",
              fontSize: 11,
              color: "#606060",
            }}
          >
            {key}
          </kbd>
        ))}
      </span>
    </div>
  );
}
