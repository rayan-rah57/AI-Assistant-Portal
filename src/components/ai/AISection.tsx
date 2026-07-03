"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AI_TOOLS, AITool } from "@/data/ai-tools";
import { CATEGORIES, type Category } from "@/lib/constants";
import SearchBar from "@/components/search/SearchBar";
import CategoryFilter from "@/components/search/CategoryFilter";
import AIGrid from "./AIGrid";
import AIDetailModal from "./AIDetailModal";

interface CapabilityState {
  multimodal: boolean;
  reasoning: boolean;
  coding: boolean;
  search: boolean;
  voice: boolean;
  vision: boolean;
  api: boolean;
  memory: boolean;
  mobile: boolean;
  uploads: boolean;
}

export default function AISection() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedAI, setSelectedAI] = useState<AITool | null>(null);

  // Advanced Filters
  const [activeTab, setActiveTab] = useState<"featured" | "explorer">("featured");
  const [pricingFilter, setPricingFilter] = useState<"All" | "Free" | "Freemium" | "Paid" | "Open Source">("All");
  const [capabilities, setCapabilities] = useState<CapabilityState>({
    multimodal: false,
    reasoning: false,
    coding: false,
    search: false,
    voice: false,
    vision: false,
    api: false,
    memory: false,
    mobile: false,
    uploads: false,
  });

  // Switch to explorer if searching or category changes
  useEffect(() => {
    if (query.trim() || activeCategory !== "All") {
      setActiveTab("explorer");
    }
  }, [query, activeCategory]);

  const toggleCapability = (key: keyof CapabilityState) => {
    setCapabilities((prev) => ({ ...prev, [key]: !prev[key] }));
    setActiveTab("explorer");
  };

  const handleClearFilters = () => {
    setQuery("");
    setActiveCategory("All");
    setPricingFilter("All");
    setCapabilities({
      multimodal: false,
      reasoning: false,
      coding: false,
      search: false,
      voice: false,
      vision: false,
      api: false,
      memory: false,
      mobile: false,
      uploads: false,
    });
  };

  // Filter & search logic
  const filteredAIs = useMemo(() => {
    let result = AI_TOOLS;

    if (activeCategory !== "All") {
      result = result.filter((t) => t.category === activeCategory);
    }

    if (query.trim()) {
      const q = query.toLowerCase().trim();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.company.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    if (pricingFilter !== "All") {
      result = result.filter((t) => t.pricing === pricingFilter);
    }

    if (capabilities.multimodal) result = result.filter((t) => t.multimodal);
    if (capabilities.reasoning) result = result.filter((t) => t.reasoning);
    if (capabilities.coding) result = result.filter((t) => t.coding);
    if (capabilities.search) result = result.filter((t) => t.search);
    if (capabilities.voice) result = result.filter((t) => t.voice);
    if (capabilities.vision) result = result.filter((t) => t.vision);
    if (capabilities.api) result = result.filter((t) => t.apiAvailable);
    if (capabilities.memory) result = result.filter((t) => t.memory);
    if (capabilities.mobile) result = result.filter((t) => t.mobileApp);
    if (capabilities.uploads) result = result.filter((t) => t.fileUploads);

    return result;
  }, [query, activeCategory, pricingFilter, capabilities]);

  // Curated collections
  const editorsPicks = useMemo(() => AI_TOOLS.filter((t) => t.featured).slice(0, 4), []);
  const bestFree = useMemo(() => AI_TOOLS.filter((t) => t.pricing === "Free" || t.pricing === "Open Source").slice(0, 4), []);
  const codingTools = useMemo(() => AI_TOOLS.filter((t) => t.category === "Coding" || t.category === "Developer APIs").slice(0, 4), []);
  const newestModels = useMemo(() => AI_TOOLS.filter((t) => t.releaseYear >= 2024).slice(0, 4), []);

  return (
    <>
      <section
        id="explore"
        aria-label="Explore AI tools universe"
        style={{
          position: "relative",
          padding: "120px 0 80px",
        }}
      >
        {/* Section top glow */}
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

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>

          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ textAlign: "center", marginBottom: 48 }}
          >
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 12,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#6EE7FF",
                marginBottom: 12,
                fontWeight: 600,
              }}
            >
              Explore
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
              The AI Universe
            </h2>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 17,
                color: "#606060",
                maxWidth: 480,
                margin: "0 auto",
                lineHeight: 1.6,
              }}
            >
              {AI_TOOLS.length} leading AI tools, platforms, and models indexed. Find your perfect match.
            </p>
          </motion.div>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <SearchBar value={query} onChange={setQuery} />
          </motion.div>

          {/* Tab Selector: Curated Featured Hub vs Interactive Explorer */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 16,
              margin: "32px 0 40px",
            }}
          >
            <button
              onClick={() => setActiveTab("featured")}
              style={{
                padding: "8px 24px",
                borderRadius: 999,
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: 14,
                fontWeight: 600,
                background: activeTab === "featured" ? "rgba(110,231,255,0.15)" : "transparent",
                border: activeTab === "featured" ? "1px solid rgba(110,231,255,0.4)" : "1px solid rgba(255,255,255,0.06)",
                color: activeTab === "featured" ? "#6EE7FF" : "#606060",
                cursor: "none",
                transition: "all 0.3s ease",
              }}
            >
              ★ Featured Hub
            </button>
            <button
              onClick={() => setActiveTab("explorer")}
              style={{
                padding: "8px 24px",
                borderRadius: 999,
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: 14,
                fontWeight: 600,
                background: activeTab === "explorer" ? "rgba(139,92,246,0.15)" : "transparent",
                border: activeTab === "explorer" ? "1px solid rgba(139,92,246,0.4)" : "1px solid rgba(255,255,255,0.06)",
                color: activeTab === "explorer" ? "#8B5CF6" : "#606060",
                cursor: "none",
                transition: "all 0.3s ease",
              }}
            >
              ☷ All Tools Explorer
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "featured" ? (
              // ── FEATURED HUB HUB VIEW ───────────────────────────────
              <motion.div
                key="featured-hub"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Editor's Picks */}
                <div style={{ marginBottom: 56 }}>
                  <h3 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 18, fontWeight: 700, color: "#ffffff", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#6EE7FF", boxShadow: "0 0 12px #6EE7FF" }} />
                    Editor&apos;s Picks
                  </h3>
                  <AIGrid items={editorsPicks} onCardClick={setSelectedAI} />
                </div>

                {/* Best Free AI */}
                <div style={{ marginBottom: 56 }}>
                  <h3 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 18, fontWeight: 700, color: "#ffffff", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#00D084", boxShadow: "0 0 12px #00D084" }} />
                    Best Free AI Tools
                  </h3>
                  <AIGrid items={bestFree} onCardClick={setSelectedAI} />
                </div>

                {/* Developer Tools */}
                <div style={{ marginBottom: 56 }}>
                  <h3 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 18, fontWeight: 700, color: "#ffffff", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#8B5CF6", boxShadow: "0 0 12px #8B5CF6" }} />
                    Developer Favorites
                  </h3>
                  <AIGrid items={codingTools} onCardClick={setSelectedAI} />
                </div>

                {/* Newest Models */}
                <div style={{ marginBottom: 56 }}>
                  <h3 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 18, fontWeight: 700, color: "#ffffff", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#F59E0B", boxShadow: "0 0 12px #F59E0B" }} />
                    Released in 2024
                  </h3>
                  <AIGrid items={newestModels} onCardClick={setSelectedAI} />
                </div>

                <div style={{ textAlign: "center", marginTop: 40 }}>
                  <button
                    onClick={() => setActiveTab("explorer")}
                    style={{
                      padding: "12px 32px",
                      borderRadius: 14,
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(255,255,255,0.02)",
                      fontFamily: "Space Grotesk, sans-serif",
                      fontWeight: 600,
                      color: "#ffffff",
                      cursor: "none",
                      transition: "all 0.2s",
                    }}
                    className="hover:bg-white/10 hover:border-white/20"
                  >
                    View All {AI_TOOLS.length} Tools →
                  </button>
                </div>
              </motion.div>
            ) : (
              // ── INTERACTIVE EXPLORER VIEW ───────────────────────────
              <motion.div
                key="explorer-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Horizontal Category Pill Scroll */}
                <CategoryFilter
                  active={activeCategory}
                  onChange={setActiveCategory}
                />

                {/* Sidebar Filter + Grid Columns */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "240px 1fr",
                    gap: 36,
                    alignItems: "start",
                  }}
                  className="max-md:grid-cols-1"
                >
                  {/* Left Sidebar Filter Controls */}
                  <aside
                    style={{
                      background: "rgba(23, 23, 23, 0.85)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      borderRadius: 20,
                      padding: "24px",
                      backdropFilter: "blur(20px)",
                      position: "sticky",
                      top: 100,
                    }}
                  >
                    <h3 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 15, fontWeight: 700, color: "#ffffff", marginBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: 10 }}>
                      Refine Database
                    </h3>

                    {/* Pricing radio filter */}
                    <div style={{ marginBottom: 24 }}>
                      <h4 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 11, fontWeight: 600, color: "#606060", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
                        Pricing Model
                      </h4>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {(["All", "Free", "Freemium", "Paid", "Open Source"] as const).map((pr) => (
                          <button
                            key={pr}
                            onClick={() => setPricingFilter(pr)}
                            style={{
                              textAlign: "left",
                              padding: "6px 12px",
                              borderRadius: 8,
                              fontSize: 13,
                              fontFamily: "Inter, sans-serif",
                              background: pricingFilter === pr ? "rgba(110,231,255,0.08)" : "transparent",
                              border: pricingFilter === pr ? "1px solid rgba(110,231,255,0.2)" : "1px solid transparent",
                              color: pricingFilter === pr ? "#6EE7FF" : "#808080",
                              cursor: "none",
                              transition: "all 0.2s",
                            }}
                          >
                            {pr}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Capabilities Checkboxes */}
                    <div>
                      <h4 style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 11, fontWeight: 600, color: "#606060", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
                        Capabilities
                      </h4>
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {[
                          { key: "multimodal", label: "Multimodal" },
                          { key: "reasoning", label: "Reasoning" },
                          { key: "coding", label: "Coding" },
                          { key: "search", label: "Web Search" },
                          { key: "voice", label: "Voice Support" },
                          { key: "vision", label: "Vision Support" },
                          { key: "api", label: "Developer API" },
                          { key: "memory", label: "Context Memory" },
                        ].map((item) => {
                          const active = capabilities[item.key as keyof CapabilityState];
                          return (
                            <button
                              key={item.key}
                              onClick={() => toggleCapability(item.key as keyof CapabilityState)}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                                background: "transparent",
                                border: "none",
                                textAlign: "left",
                                cursor: "none",
                                fontSize: 13,
                                fontFamily: "Inter, sans-serif",
                                color: active ? "#ffffff" : "#606060",
                                padding: "2px 4px",
                                transition: "color 0.2s",
                              }}
                            >
                              <span
                                style={{
                                  width: 14,
                                  height: 14,
                                  borderRadius: 4,
                                  border: active ? "1px solid #8B5CF6" : "1px solid rgba(255,255,255,0.15)",
                                  background: active ? "#8B5CF6" : "transparent",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: 8,
                                  color: "#000",
                                  fontWeight: "bold",
                                  transition: "all 0.2s",
                                }}
                              >
                                {active && "✓"}
                              </span>
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </aside>

                  {/* Main Grid Side */}
                  <div>
                    {/* Filter and reset indicators */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 20,
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: 13,
                          color: "#404040",
                        }}
                        aria-live="polite"
                        aria-atomic="true"
                      >
                        {filteredAIs.length === AI_TOOLS.length
                          ? `All ${AI_TOOLS.length} tools indexed`
                          : `${filteredAIs.length} matches found`}
                      </p>

                      {(query || activeCategory !== "All" || pricingFilter !== "All" || Object.values(capabilities).some(Boolean)) && (
                        <button
                          id="clear-filters-btn"
                          aria-label="Clear all explorer filters"
                          onClick={handleClearFilters}
                          style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 12,
                            color: "#6EE7FF",
                            background: "transparent",
                            border: "none",
                            cursor: "none",
                            transition: "opacity 0.2s",
                          }}
                          className="hover:opacity-70"
                        >
                          Reset Filters ✕
                        </button>
                      )}
                    </div>

                    <AIGrid items={filteredAIs} onCardClick={setSelectedAI} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Modal detail card */}
      <AIDetailModal
        ai={selectedAI}
        onClose={() => setSelectedAI(null)}
        onSelect={(aiItem) => setSelectedAI(aiItem)}
      />
    </>
  );
}
