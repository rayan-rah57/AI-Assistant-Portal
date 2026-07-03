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
  { value: 100,  suffix: "+", label: "AI Tools" },
  { value: 100,  suffix: "%", label: "Official Links" },
  { value: 0,    suffix: "",  label: "Signups Required" },
  { value: 1,    suffix: "",  label: "AI Ecosystem" },
] as const;

// ── Category list ────────────────────────────────────────────

export const CATEGORIES = [
  "All",
  "General Chat",
  "Coding",
  "Research",
  "Image Generation",
  "Video Generation",
  "Music",
  "Voice",
  "Writing",
  "Education",
  "Productivity",
  "Business",
  "Presentation",
  "Search",
  "Translation",
  "Agents",
  "Automation",
  "Developer APIs",
  "Open Source Models",
  "Local AI",
  "Healthcare",
  "Design",
  "Marketing"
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

// ── Category Icons Map ───────────────────────────────────────

export const CATEGORY_ICONS: Record<string, string> = {
  "All": "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  "General Chat": "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  "Coding": "M16 18l6-6-6-6M8 6l-6 6 6 6",
  "Research": "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20M4 19.5V5a2.5 2.5 0 0 1 6.5-2.5H20",
  "Image Generation": "M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z M21 15l-5-5L5 21",
  "Video Generation": "M23 7l-7 5 7 5V7z M1 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H1a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  "Music": "M9 18V5l12-2v13 M9 10l12-2 M9 21a3 3 0 1 1-3-3 3 3 0 0 1 3 3z M21 19a3 3 0 1 1-3-3 3 3 0 0 1 3 3z",
  "Voice": "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z M19 10v2a7 7 0 0 1-14 0v-2 M12 19v4M8 23h8",
  "Writing": "M12 20h9 M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z",
  "Education": "M22 10v6M2 10l10-5 10 5-10 5z M6 12.5V16a6 6 0 0 0 12 0v-3.5",
  "Productivity": "M9 11l3 3L22 4 M20 12v6a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9",
  "Business": "M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2 2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1 M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4 M8 1v4M12 1v4",
  "Presentation": "M12 2v20 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  "Search": "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35",
  "Translation": "M5 8h10M9 5v3 M14 14.5A5.5 5.5 0 0 1 9 17 M21 14h-6M18 11v6",
  "Agents": "M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 14c-6 0-10 2-10 6v2h20v-2c0-4-4-6-10-6z",
  "Automation": "M22 12h-4l-3 9L9 3l-3 9H2",
  "Developer APIs": "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5",
  "Open Source Models": "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
  "Local AI": "M12 2L2 22h20L12 2z",
  "Healthcare": "M22 12h-4l-3 9L9 3l-3 9H2",
  "Design": "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 6v12M6 12h12",
  "Marketing": "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
};

