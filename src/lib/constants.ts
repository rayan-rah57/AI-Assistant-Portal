// ============================================================
// SITE CONSTANTS — AI Nexus
// ============================================================

export const SITE_NAME = "AI Nexus";
export const SITE_TAGLINE = "The AI Universe";
export const SITE_DESCRIPTION =
  "One portal to access the world's most powerful AI assistants. Discover, compare, and launch the best free AI tools.";
export const SITE_URL = "https://ai-nexus.vercel.app";

// ── Navigation ──────────────────────────────────────────────

export const NAV_ITEMS = [
  { label: "Home",     href: "#home" },
  { label: "Explore",  href: "#explore" },
  { label: "Compare",  href: "#compare" },
  { label: "Timeline", href: "#timeline" },
  { label: "About",    href: "#about" },
] as const;

// ── Stats counters ───────────────────────────────────────────

export const STATS = [
  { value: 13,   suffix: "+", label: "AI Assistants" },
  { value: 100,  suffix: "%", label: "Official Links" },
  { value: 0,    suffix: "",  label: "Signups Required" },
  { value: 1,    suffix: "",  label: "Beautiful Portal" },
] as const;

// ── Category list ────────────────────────────────────────────

export const CATEGORIES = [
  "All",
  "Coding",
  "Writing",
  "Research",
  "Education",
  "Image Generation",
  "Video",
  "Productivity",
  "Reasoning",
  "Agents",
  "Open Source",
] as const;

export type Category = (typeof CATEGORIES)[number];

// ── Comparison metrics ───────────────────────────────────────

export const COMPARISON_METRICS = [
  { key: "coding",     label: "Coding" },
  { key: "writing",    label: "Writing" },
  { key: "math",       label: "Math" },
  { key: "research",   label: "Research" },
  { key: "speed",      label: "Speed" },
  { key: "reasoning",  label: "Reasoning" },
  { key: "creativity", label: "Creativity" },
  { key: "freeUsage",  label: "Free Usage" },
  { key: "overall",    label: "Overall" },
] as const;

export type MetricKey = (typeof COMPARISON_METRICS)[number]["key"];

// ── Social links (update with real URLs) ─────────────────────

export const SOCIAL_LINKS = {
  github:    "https://github.com",
  portfolio: "https://example.com",
  linkedin:  "https://linkedin.com",
  contact:   "mailto:hello@example.com",
} as const;

// ── Footer quote ─────────────────────────────────────────────

export const FOOTER_QUOTE = "Explore intelligence without limits.";

// ── localStorage keys ────────────────────────────────────────

export const LS_FAVORITES_KEY = "ai-nexus:favorites";
