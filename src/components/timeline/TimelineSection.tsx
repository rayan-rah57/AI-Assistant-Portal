"use client";

import { motion } from "framer-motion";
import { TIMELINE_EVENTS, TimelineEvent as TimelineEventType } from "@/data/timeline";
import TimelineEvent from "./TimelineEvent";

// ── Year Separator Badge ─────────────────────────────────────

function YearSeparator({ year }: { year: number }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        margin: "64px 0 32px",
        zIndex: 2,
      }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          padding: "8px 24px",
          background: "#050505",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderRadius: 999,
          color: "#ffffff",
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: 16,
          fontWeight: 700,
          boxShadow: "0 0 24px rgba(255,255,255,0.06), inset 0 0 12px rgba(255,255,255,0.03)",
        }}
      >
        {year}
      </motion.div>
    </div>
  );
}

// ── Main TimelineSection ──────────────────────────────────────

export default function TimelineSection() {
  // Sort timeline events chronologically (already sorted, but let's be sure)
  const sortedEvents = [...TIMELINE_EVENTS].sort((a, b) => {
    // Basic year sort, then custom month index mapping if needed
    if (a.year !== b.year) return a.year - b.year;
    // Map months to index
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    const indexA = a.month ? months.indexOf(a.month) : 0;
    const indexB = b.month ? months.indexOf(b.month) : 0;
    return indexA - indexB;
  });

  return (
    <section
      id="timeline"
      aria-label="History and milestones timeline"
      style={{
        position: "relative",
        padding: "120px 0 80px",
        background: "#050505",
        overflow: "hidden",
      }}
    >
      {/* Top divider line */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80vw",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(110,231,255,0.3), rgba(139,92,246,0.3), transparent)",
        }}
      />

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 32px" }}>
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 12,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#FF7000",
              marginBottom: 12,
              fontWeight: 600,
            }}
          >
            History
          </p>
          <h2
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#ffffff",
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            AI Evolution Timeline
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              color: "#606060",
              maxWidth: 520,
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            A chronological journey of the milestone releases, models, and breakthroughs that shaped the consumer AI landscape.
          </p>
        </motion.div>

        {/* Timeline Path Container */}
        <div style={{ position: "relative", width: "100%", marginTop: 48 }}>
          
          {/* Vertical Central Line */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "50%",
              top: 40,
              bottom: 40,
              width: 2,
              transform: "translateX(-50%)",
              background: "linear-gradient(to bottom, #10A37F 0%, #CC785C 20%, #6C63FF 40%, #4285F4 60%, #4D6BFE 80%, #34A853 100%)",
              zIndex: 1,
            }}
            className="max-md:left-4 max-md:transform-none"
          />

          {/* Events rendering grouped/mapped */}
          <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
            {(() => {
              let currentYear = 0;
              return sortedEvents.map((event, idx) => {
                const showYearSeparator = event.year !== currentYear;
                if (showYearSeparator) {
                  currentYear = event.year;
                }

                return (
                  <div key={event.id} style={{ display: "contents" }}>
                    {showYearSeparator && <YearSeparator year={event.year} />}
                    <TimelineEvent
                      event={event}
                      isLeft={idx % 2 === 0}
                    />
                  </div>
                );
              });
            })()}
          </div>

        </div>

      </div>
    </section>
  );
}
