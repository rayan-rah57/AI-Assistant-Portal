import HeroSection from "@/components/hero/HeroSection";
import AISection from "@/components/ai/AISection";
import CompareSection from "@/components/comparison/CompareSection";

/**
 * Main page — sections assembled as phases complete.
 * Phase 5: HeroSection ✓
 * Phase 6: AISection ✓
 */
export default function Home() {
  return (
    <>
      <HeroSection />
      <AISection />

      {/* ── Phase 7: Compare ── */}
      <CompareSection />

      {/* ── Phase 8: Timeline ── */}
      <section
        id="timeline"
        aria-label="AI History Timeline"
        style={{
          minHeight: "40vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#303030", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Timeline section — Phase 8
        </p>
      </section>
    </>
  );
}
