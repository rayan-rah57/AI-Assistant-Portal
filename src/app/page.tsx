import HeroSection from "@/components/hero/HeroSection";
import AISection from "@/components/ai/AISection";
import CompareSection from "@/components/comparison/CompareSection";
import TimelineSection from "@/components/timeline/TimelineSection";
import StatsSection from "@/components/stats/StatsSection";

/**
 * Main page — sections assembled as phases complete.
 * Phase 5: HeroSection ✓
 * Phase 6: AISection ✓
 * Phase 7: CompareSection ✓
 * Phase 8: TimelineSection ✓
 * Phase 9: StatsSection ✓
 */
export default function Home() {
  return (
    <>
      <HeroSection />
      <AISection />

      {/* ── Phase 7: Compare ── */}
      <CompareSection />

      {/* ── Phase 8: Timeline ── */}
      <TimelineSection />

      {/* ── Phase 9: Statistics ── */}
      <StatsSection />
    </>
  );
}
