// Main page — sections will be assembled here as components are built.
// Currently a placeholder to validate the dev server runs.

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "16px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <h1
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: "clamp(40px, 6vw, 80px)",
          background: "linear-gradient(135deg, #6EE7FF, #8B5CF6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          textAlign: "center",
        }}
      >
        AI Nexus
      </h1>
      <p style={{ color: "#B0B0B0", fontSize: "18px" }}>
        Phase 1 complete — building in progress ✦
      </p>
    </main>
  );
}
