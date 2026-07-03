"use client";

import { useState, useRef, useEffect } from "react";
import { AIAssistant } from "@/data/ai";
import { cn } from "@/lib/utils";

interface AISelectorProps {
  label: string;
  selected: AIAssistant;
  options: AIAssistant[];
  onSelect: (ai: AIAssistant) => void;
  color: string;
}

export default function AISelector({
  label,
  selected,
  options,
  onSelect,
  color,
}: AISelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: "relative", width: "100%" }}>
      <label
        style={{
          display: "block",
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: 12,
          fontWeight: 600,
          color: "#606060",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          marginBottom: 8,
        }}
      >
        {label}
      </label>

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          width: "100%",
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          background: "rgba(23, 23, 23, 0.8)",
          border: isOpen ? `1px solid ${color}` : "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: 14,
          color: "#ffffff",
          fontFamily: "Inter, sans-serif",
          fontSize: 15,
          fontWeight: 600,
          cursor: "none",
          textAlign: "left",
          transition: "border-color 0.2s, box-shadow 0.2s",
          boxShadow: isOpen ? `0 0 16px ${color}20` : "none",
          backdropFilter: "blur(20px)",
        }}
        className="hover:border-white/20"
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Logo representation */}
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: `${selected.color}15`,
              border: `1px solid ${selected.color}30`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              fontWeight: 700,
              color: selected.color,
            }}
          >
            {selected.name.charAt(0)}
          </span>
          <span>{selected.name}</span>
        </div>

        {/* Chevron arrow */}
        <svg
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.25s ease",
            color: "#606060",
          }}
        >
          <path d="M1 1l5 5 5-5" />
        </svg>
      </button>

      {/* Dropdown Options */}
      {isOpen && (
        <ul
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            right: 0,
            maxHeight: 280,
            overflowY: "auto",
            background: "#111111",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: 14,
            padding: "8px 0",
            margin: 0,
            listStyle: "none",
            zIndex: 10,
            boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
            backdropFilter: "blur(20px)",
          }}
          className="no-scrollbar"
        >
          {options.map((ai) => {
            const isSelected = ai.id === selected.id;
            return (
              <li key={ai.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect(ai);
                    setIsOpen(false);
                  }}
                  style={{
                    width: "100%",
                    padding: "10px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    background: isSelected ? "rgba(255, 255, 255, 0.04)" : "transparent",
                    border: "none",
                    color: isSelected ? "#ffffff" : "#B0B0B0",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 14,
                    fontWeight: isSelected ? 600 : 500,
                    cursor: "none",
                    textAlign: "left",
                    transition: "background 0.2s, color 0.2s",
                  }}
                  className="hover:bg-white/5 hover:text-white"
                >
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 6,
                      background: `${ai.color}15`,
                      border: `1px solid ${ai.color}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      fontWeight: 700,
                      color: ai.color,
                    }}
                  >
                    {ai.name.charAt(0)}
                  </span>
                  <span style={{ flexGrow: 1 }}>{ai.name}</span>
                  {isSelected && (
                    <span style={{ color: color, fontSize: 14 }}>✓</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
