"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { AI_ASSISTANTS, AIAssistant, searchAIs, getAIsByCategory } from "@/data/ai";
import { CATEGORIES, type Category } from "@/lib/constants";
import SearchBar from "@/components/search/SearchBar";
import CategoryFilter from "@/components/search/CategoryFilter";
import AIGrid from "./AIGrid";
import AIDetailModal from "./AIDetailModal";

/**
 * AISection
 * Core section: search, filter, grid, modal.
 * All state lives here and is passed down as props.
 */
export default function AISection() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedAI, setSelectedAI] = useState<AIAssistant | null>(null);

  // Filter & search — derived state, no extra useEffect needed
  const filteredAIs = useMemo(() => {
    let result = activeCategory === "All"
      ? AI_ASSISTANTS
      : getAIsByCategory(activeCategory);

    if (query.trim()) {
      const searched = searchAIs(query);
      result = result.filter((ai) => searched.some((s) => s.id === ai.id));
    }

    return result;
  }, [query, activeCategory]);

  const handleCategoryChange = (cat: Category) => {
    setActiveCategory(cat);
  };

  return (
    <>
      <section
        id="explore"
        aria-label="Explore AI assistants"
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
            style={{ textAlign: "center", marginBottom: 56 }}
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
              {AI_ASSISTANTS.length} of the world&apos;s best AI assistants,
              curated and ready to launch.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <SearchBar value={query} onChange={setQuery} />
          </motion.div>

          {/* Category filter */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <CategoryFilter
              active={activeCategory}
              onChange={handleCategoryChange}
            />
          </motion.div>

          {/* Results count */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 24,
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
              {filteredAIs.length === AI_ASSISTANTS.length
                ? `All ${AI_ASSISTANTS.length} assistants`
                : `${filteredAIs.length} of ${AI_ASSISTANTS.length} assistants`}
            </p>

            {(query || activeCategory !== "All") && (
              <button
                id="clear-filters-btn"
                aria-label="Clear all filters"
                onClick={() => { setQuery(""); setActiveCategory("All"); }}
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
                Clear filters ✕
              </button>
            )}
          </div>

          {/* Grid */}
          <AIGrid items={filteredAIs} onCardClick={setSelectedAI} />
        </div>
      </section>

      {/* Modal — rendered outside the section but managed here */}
      <AIDetailModal ai={selectedAI} onClose={() => setSelectedAI(null)} />
    </>
  );
}
