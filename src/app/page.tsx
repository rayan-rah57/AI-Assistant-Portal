// Main page — sections assembled here as phases are completed.
// Phase 3 complete: Navbar, Footer, and SmoothScroll are active.

export default function Home() {
  return (
    <>
      {/* Hero placeholder — will be replaced in Phase 5 */}
      <section
        id="home"
        aria-label="Hero section"
        style={{
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 20,
          textAlign: "center",
          padding: "0 32px",
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(110,231,255,0.07) 0%, transparent 70%)",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 16px",
            borderRadius: 999,
            border: "1px solid rgba(110,231,255,0.2)",
            background: "rgba(110,231,255,0.05)",
            marginBottom: 16,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#6EE7FF", display: "inline-block" }} />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#6EE7FF", fontWeight: 500 }}>
            Phase 3 Active — Layout & Navigation
          </span>
        </div>

        <h1
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: "clamp(48px, 8vw, 96px)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            background: "linear-gradient(135deg, #ffffff 40%, #6EE7FF 70%, #8B5CF6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            maxWidth: 800,
          }}
        >
          The AI Universe
        </h1>

        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "clamp(16px, 2vw, 20px)",
            color: "#B0B0B0",
            maxWidth: 520,
            lineHeight: 1.7,
          }}
        >
          One portal to access the world&apos;s most powerful AI assistants.
          Discover, compare, and launch — all for free.
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
          <a href="#explore" className="btn-primary" style={{ cursor: "none" }}>
            Explore AI ↓
          </a>
          <a href="https://chat.openai.com" target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ cursor: "none" }}>
            Launch Now ⚡
          </a>
        </div>
      </section>

      {/* Explore section placeholder */}
      <section
        id="explore"
        aria-label="Explore AI section"
        className="section"
        style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <p style={{ color: "#404040", fontFamily: "Inter, sans-serif", fontSize: 14 }}>
          AI Universe section — Phase 6
        </p>
      </section>

      {/* Compare section placeholder */}
      <section
        id="compare"
        aria-label="Compare AI section"
        className="section"
        style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <p style={{ color: "#404040", fontFamily: "Inter, sans-serif", fontSize: 14 }}>
          Compare section — Phase 7
        </p>
      </section>

      {/* Timeline section placeholder */}
      <section
        id="timeline"
        aria-label="AI Timeline section"
        className="section"
        style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <p style={{ color: "#404040", fontFamily: "Inter, sans-serif", fontSize: 14 }}>
          Timeline section — Phase 8
        </p>
      </section>
    </>
  );
}
