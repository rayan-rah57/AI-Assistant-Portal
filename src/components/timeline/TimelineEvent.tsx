"use client";

import { motion } from "framer-motion";
import { TimelineEvent as TimelineEventType } from "@/data/timeline";

interface TimelineEventProps {
  event: TimelineEventType;
  isLeft: boolean;
}

export default function TimelineEvent({ event, isLeft }: TimelineEventProps) {
  // Glow style based on brand color
  const glowStyle = {
    "--brand-color": event.color,
    boxShadow: `0 4px 20px rgba(0,0,0,0.4)`,
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isLeft ? "flex-end" : "flex-start",
        position: "relative",
        width: "50%",
        padding: "20px 40px",
        left: isLeft ? "0" : "50%",
      }}
      className="max-md:left-0 max-md:w-full max-md:pl-10 max-md:pr-0 max-md:justify-start"
    >
      {/* Connector Dot on Central Line */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          transform: "translateY(-50%)",
          right: isLeft ? -10 : "auto",
          left: isLeft ? "auto" : -10,
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: "#050505",
          border: `3px solid ${event.color}`,
          boxShadow: `0 0 12px ${event.color}`,
          zIndex: 3,
        }}
        className="max-md:left-[6px] max-md:right-auto"
      />

      {/* Connection Indicator Bar */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          height: 1,
          width: 20,
          background: `linear-gradient(90deg, ${isLeft ? event.color : "transparent"}, ${isLeft ? "transparent" : event.color})`,
          right: isLeft ? 10 : "auto",
          left: isLeft ? "auto" : 10,
          zIndex: 1,
        }}
        className="max-md:hidden"
      />

      {/* Card Content Container */}
      <motion.article
        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          ...glowStyle,
          width: "100%",
          maxWidth: 420,
          borderRadius: 16,
          background: "rgba(23, 23, 23, 0.85)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          padding: "20px 24px",
          position: "relative",
          backdropFilter: "blur(20px)",
          cursor: "none",
          transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
        }}
        className="hover:scale-[1.02]"
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = `${event.color}40`;
          e.currentTarget.style.boxShadow = `0 12px 30px rgba(0,0,0,0.5), 0 0 20px ${event.color}15`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
          e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.4)";
        }}
      >
        {/* Date / Milestone row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 12,
              fontWeight: 600,
              color: event.color,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {event.month} {event.year}
          </span>
          <span
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontSize: 10,
              fontWeight: 600,
              color: "#606060",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.06)",
              padding: "2px 8px",
              borderRadius: 999,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {event.milestone}
          </span>
        </div>

        {/* AI Name / Brand */}
        <h4
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: 18,
            fontWeight: 700,
            color: "#ffffff",
            margin: 0,
          }}
        >
          {event.name}
        </h4>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 12,
            color: "#606060",
            margin: "2px 0 12px",
          }}
        >
          by {event.company}
        </p>

        {/* Summary Description */}
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 13,
            color: "#B0B0B0",
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          {event.description}
        </p>
      </motion.article>
    </div>
  );
}
