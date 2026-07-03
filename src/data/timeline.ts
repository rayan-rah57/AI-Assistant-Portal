// ============================================================
// TIMELINE DATA — AI Nexus
// ============================================================

export interface TimelineEvent {
  id:          string;
  year:        number;
  month?:      string;
  name:        string;
  company:     string;
  aiId:        string;          // references AI_ASSISTANTS id
  description: string;
  milestone:   string;          // short label for the timeline node
  color:       string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "chatgpt-launch",
    year: 2022,
    month: "November",
    name: "ChatGPT",
    company: "OpenAI",
    aiId: "chatgpt",
    description:
      "OpenAI launches ChatGPT based on GPT-3.5, igniting the public AI revolution. It reaches 1 million users in just 5 days.",
    milestone: "The Spark",
    color: "#10A37F",
  },
  {
    id: "claude-launch",
    year: 2023,
    month: "March",
    name: "Claude",
    company: "Anthropic",
    aiId: "claude",
    description:
      "Anthropic releases Claude 1, an AI assistant focused on safety and helpfulness, positioning itself as a thoughtful alternative to ChatGPT.",
    milestone: "Safety First",
    color: "#CC785C",
  },
  {
    id: "perplexity-launch",
    year: 2023,
    month: "January",
    name: "Perplexity",
    company: "Perplexity AI",
    aiId: "perplexity",
    description:
      "Perplexity AI reimagines web search as a conversational AI experience, delivering cited real-time answers and disrupting traditional search engines.",
    milestone: "Search Reimagined",
    color: "#20B2AA",
  },
  {
    id: "mistral-launch",
    year: 2023,
    month: "September",
    name: "Mistral",
    company: "Mistral AI",
    aiId: "mistral",
    description:
      "French startup Mistral AI releases its first open-source model, competing with much larger players and championing European AI sovereignty.",
    milestone: "Open Europe",
    color: "#FF7000",
  },
  {
    id: "poe-expansion",
    year: 2023,
    month: "February",
    name: "Poe",
    company: "Quora",
    aiId: "poe",
    description:
      "Quora launches Poe publicly — a multi-model AI hub giving users access to ChatGPT, Claude, and other frontier models in one place.",
    milestone: "The Aggregator",
    color: "#6C63FF",
  },
  {
    id: "gemini-launch",
    year: 2024,
    month: "February",
    name: "Gemini",
    company: "Google DeepMind",
    aiId: "gemini",
    description:
      "Google unveils Gemini, its most capable and multimodal AI, replacing Bard. Gemini 1.5 Pro introduces a 1 million token context window.",
    milestone: "Google's Bet",
    color: "#4285F4",
  },
  {
    id: "deepseek-r1",
    year: 2024,
    month: "November",
    name: "DeepSeek R1",
    company: "DeepSeek",
    aiId: "deepseek",
    description:
      "DeepSeek stuns the AI world by releasing R1, an open-source reasoning model matching OpenAI o1 at a fraction of the training cost.",
    milestone: "The Disruptor",
    color: "#4D6BFE",
  },
  {
    id: "kimi-launch",
    year: 2024,
    month: "March",
    name: "Kimi",
    company: "Moonshot AI",
    aiId: "kimi",
    description:
      "Moonshot AI launches Kimi with a record-breaking long-context window, enabling analysis of entire books and large codebases in a single prompt.",
    milestone: "Infinite Memory",
    color: "#7C3AED",
  },
  {
    id: "qwen-launch",
    year: 2024,
    month: "September",
    name: "Qwen 2.5",
    company: "Alibaba Cloud",
    aiId: "qwen",
    description:
      "Alibaba Cloud releases Qwen 2.5, a highly capable open-source model series with 29-language support and top coding performance.",
    milestone: "Open East",
    color: "#FF6A00",
  },
  {
    id: "grok-3",
    year: 2024,
    month: "December",
    name: "Grok 3",
    company: "xAI",
    aiId: "grok",
    description:
      "Elon Musk's xAI releases Grok 3, trained on a massive GPU cluster, with real-time X data access and a powerful DeepSearch feature.",
    milestone: "X Intelligence",
    color: "#1DA1F2",
  },
  {
    id: "notebooklm-audio",
    year: 2024,
    month: "September",
    name: "NotebookLM",
    company: "Google",
    aiId: "notebooklm",
    description:
      "Google's NotebookLM goes viral with its Audio Overview feature — turning research documents into realistic podcast conversations.",
    milestone: "The Viral Notebook",
    color: "#34A853",
  },
];

// ── Helper ────────────────────────────────────────────────────

export function getEventsByYear(year: number): TimelineEvent[] {
  return TIMELINE_EVENTS.filter((e) => e.year === year);
}

export const TIMELINE_YEARS = [
  ...new Set(TIMELINE_EVENTS.map((e) => e.year)),
].sort((a, b) => a - b);
