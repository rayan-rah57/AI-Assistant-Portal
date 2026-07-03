import HeroSection from "@/components/hero/HeroSection";

/**
 * Main page — sections assembled as phases complete.
 * Phase 5: HeroSection is live.
 */
export default function Home() {
  return (
    <>
      {/* ── Phase 5: Hero ── */}
      <HeroSection />

      {/* ── Phase 6: AI Universe section (coming soon) ── */}
      <section
        id="explore"
        aria-label="Explore AI assistants"
        style={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            color: "#303030",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          AI Universe — Phase 6
        </p>
      </section>

      {/* ── Phase 7: Compare ── */}
      <section
        id="compare"
        aria-label="Compare AI assistants"
        style={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            color: "#303030",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Compare section — Phase 7
        </p>
      </section>

      {/* ── Phase 8: Timeline ── */}
      <section
        id="timeline"
        aria-label="AI History Timeline"
        style={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            color: "#303030",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Timeline section — Phase 8
        </p>
      </section>
    </>
  );
}
