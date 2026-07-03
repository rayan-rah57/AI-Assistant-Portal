import { Category } from "@/lib/constants";

// ============================================================
// TYPE DEFINITIONS
// ============================================================

export interface AIScores {
  coding:     number; // 0-100 editorial estimate
  writing:    number;
  math:       number;
  research:   number;
  speed:      number;
  reasoning:  number;
  creativity: number;
  freeUsage:  number;
  overall:    number;
}

export interface AIPricing {
  free:          string;
  paid?:         string;
  contextWindow?: string;
}

export interface AIAssistant {
  id:           string;
  name:         string;
  logo:         string;         // path relative to /public/
  description:  string;
  company:      string;
  website:      string;
  categories:   Category[];
  bestFor:      string[];
  strengths:    string[];
  limitations:  string[];
  pricing:      AIPricing;
  scores:       AIScores;
  featured:     boolean;
  color:        string;         // brand accent hex
  launchYear:   number;
  tagline:      string;
}

// ============================================================
// AI DATA
// NOTE: Scores are editorial/qualitative estimates only,
// not scientific benchmarks. See disclaimer in Compare section.
// ============================================================

export const AI_ASSISTANTS: AIAssistant[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    logo: "/logos/chatgpt.svg",
    tagline: "The AI that started the revolution",
    description:
      "The pioneer that brought conversational AI to the mainstream. ChatGPT excels at a wide range of tasks from creative writing to coding, backed by OpenAI's cutting-edge models.",
    company: "OpenAI",
    website: "https://chat.openai.com",
    categories: ["Writing", "Coding", "Research", "Productivity", "Education"],
    bestFor: ["General conversation", "Creative writing", "Code generation", "Brainstorming"],
    strengths: [
      "Exceptional instruction-following",
      "Broad knowledge base",
      "DALL-E image generation (paid)",
      "Plugin & GPT ecosystem",
      "Voice mode available",
    ],
    limitations: [
      "Knowledge cutoff",
      "Can hallucinate facts",
      "Advanced features require subscription",
    ],
    pricing: {
      free: "GPT-4o with limits",
      paid: "ChatGPT Plus at $20/month for higher limits",
      contextWindow: "128K tokens",
    },
    scores: {
      coding: 90, writing: 92, math: 82, research: 85,
      speed: 80, reasoning: 88, creativity: 90, freeUsage: 72, overall: 88,
    },
    featured: true,
    color: "#10A37F",
    launchYear: 2022,
  },
  {
    id: "claude",
    name: "Claude",
    logo: "/logos/claude.svg",
    tagline: "The thoughtful, nuanced AI assistant",
    description:
      "Anthropic's flagship model known for long-form reasoning, nuanced writing, and handling extremely long documents. Claude prioritizes safety and helpfulness.",
    company: "Anthropic",
    website: "https://claude.ai",
    categories: ["Writing", "Research", "Coding", "Reasoning", "Education"],
    bestFor: ["Long document analysis", "Nuanced writing", "Complex reasoning", "Code review"],
    strengths: [
      "Exceptional long-context handling (200K tokens)",
      "Nuanced and thoughtful responses",
      "Strong at analysis and summarization",
      "Excellent coding assistance",
      "Artifacts feature for code/documents",
    ],
    limitations: [
      "No image generation",
      "Limited memory across sessions",
      "Some web access limitations",
    ],
    pricing: {
      free: "Claude Sonnet with daily limits",
      paid: "Claude Pro at $20/month",
      contextWindow: "200K tokens",
    },
    scores: {
      coding: 92, writing: 95, math: 83, research: 93,
      speed: 78, reasoning: 95, creativity: 88, freeUsage: 70, overall: 91,
    },
    featured: true,
    color: "#CC785C",
    launchYear: 2023,
  },
  {
    id: "gemini",
    name: "Gemini",
    logo: "/logos/gemini.svg",
    tagline: "Google's most capable AI",
    description:
      "Google DeepMind's multimodal AI model that integrates seamlessly with Google services. Excels at search-grounded research, image understanding, and creative tasks.",
    company: "Google DeepMind",
    website: "https://gemini.google.com",
    categories: ["Research", "Writing", "Coding", "Productivity", "Education"],
    bestFor: ["Real-time web search", "Google Workspace integration", "Multimodal tasks", "Research"],
    strengths: [
      "Real-time web access",
      "Massive 1M token context window",
      "Multimodal (text, image, video)",
      "Deep Google Search integration",
      "Free access to Gemini 2.0",
    ],
    limitations: [
      "Can be verbose",
      "Inconsistent across models",
      "Google ecosystem lock-in",
    ],
    pricing: {
      free: "Gemini 2.0 Flash free",
      paid: "Google One AI Premium at $19.99/month",
      contextWindow: "1M tokens",
    },
    scores: {
      coding: 88, writing: 85, math: 86, research: 92,
      speed: 88, reasoning: 90, creativity: 82, freeUsage: 88, overall: 89,
    },
    featured: true,
    color: "#4285F4",
    launchYear: 2024,
  },
  {
    id: "perplexity",
    name: "Perplexity",
    logo: "/logos/perplexity.svg",
    tagline: "AI-powered search engine",
    description:
      "A search-first AI that delivers cited, real-time answers to any question. Perplexity combines the best of web search with conversational AI.",
    company: "Perplexity AI",
    website: "https://www.perplexity.ai",
    categories: ["Research", "Education", "Productivity"],
    bestFor: ["Real-time research", "Fact-checking", "Academic research", "News summarization"],
    strengths: [
      "Always up-to-date with citations",
      "Clean answer format with sources",
      "Excellent for research papers",
      "Spaces for collaborative research",
      "No knowledge cutoff",
    ],
    limitations: [
      "Less creative than pure LLMs",
      "Not ideal for coding tasks",
      "Deep search limited in free tier",
    ],
    pricing: {
      free: "5 Pro searches per day",
      paid: "Perplexity Pro at $20/month",
      contextWindow: "Variable by model",
    },
    scores: {
      coding: 55, writing: 75, math: 65, research: 97,
      speed: 85, reasoning: 80, creativity: 55, freeUsage: 75, overall: 78,
    },
    featured: true,
    color: "#20B2AA",
    launchYear: 2023,
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    logo: "/logos/deepseek.svg",
    tagline: "Open-source reasoning powerhouse",
    description:
      "China's breakthrough open-source AI that rivals frontier models at a fraction of the cost. DeepSeek R1 is exceptional for math and coding tasks.",
    company: "DeepSeek",
    website: "https://chat.deepseek.com",
    categories: ["Coding", "Reasoning", "Math", "Open Source"],
    bestFor: ["Complex math problems", "Algorithm design", "Code generation", "Logical reasoning"],
    strengths: [
      "State-of-the-art math & coding",
      "Fully open-source weights",
      "Transparent reasoning chain (R1)",
      "Free to use",
      "Efficient inference",
    ],
    limitations: [
      "Chinese content moderation",
      "Slower than some competitors",
      "Limited multimodal support",
    ],
    pricing: {
      free: "Fully free on web",
      paid: "API pricing only",
      contextWindow: "64K tokens",
    },
    scores: {
      coding: 94, writing: 78, math: 97, research: 80,
      speed: 72, reasoning: 96, creativity: 72, freeUsage: 95, overall: 87,
    },
    featured: true,
    color: "#4D6BFE",
    launchYear: 2024,
  },
  {
    id: "grok",
    name: "Grok",
    logo: "/logos/grok.svg",
    tagline: "Real-time X/Twitter intelligence",
    description:
      "xAI's AI assistant with real-time access to X (Twitter) data and a sharp, witty personality. Grok 3 is highly capable at reasoning and analysis.",
    company: "xAI",
    website: "https://grok.com",
    categories: ["Writing", "Research", "Reasoning", "Coding"],
    bestFor: ["Real-time news", "Social trends", "Direct answers", "Technical reasoning"],
    strengths: [
      "Real-time X/Twitter data",
      "Witty and direct personality",
      "Grok 3 DeepSearch feature",
      "No censorship on controversial topics",
      "Think mode for deep reasoning",
    ],
    limitations: [
      "Requires X account",
      "Personality can be polarizing",
      "Limited integrations",
    ],
    pricing: {
      free: "Basic access on X",
      paid: "X Premium at $8/month",
      contextWindow: "128K tokens",
    },
    scores: {
      coding: 87, writing: 83, math: 85, research: 86,
      speed: 83, reasoning: 89, creativity: 82, freeUsage: 68, overall: 84,
    },
    featured: false,
    color: "#1DA1F2",
    launchYear: 2024,
  },
  {
    id: "copilot",
    name: "Microsoft Copilot",
    logo: "/logos/copilot.svg",
    tagline: "AI integrated into your work life",
    description:
      "Microsoft's AI assistant powered by OpenAI models, deeply integrated into Windows, Office 365, Bing, and Edge. The most accessible free frontier AI for daily use.",
    company: "Microsoft",
    website: "https://copilot.microsoft.com",
    categories: ["Productivity", "Writing", "Research", "Coding", "Image Generation"],
    bestFor: ["Office documents", "Bing-powered research", "Daily productivity", "Image generation"],
    strengths: [
      "Free access to GPT-4 level quality",
      "DALL-E image generation for free",
      "Bing Search integration",
      "Deep Microsoft 365 integration",
      "No account needed for basic use",
    ],
    limitations: [
      "Heavily filtered content",
      "Tied to Microsoft ecosystem",
      "Variable response quality",
    ],
    pricing: {
      free: "Fully free with Bing search",
      paid: "Microsoft 365 Copilot (enterprise)",
      contextWindow: "Variable",
    },
    scores: {
      coding: 80, writing: 82, math: 75, research: 83,
      speed: 82, reasoning: 80, creativity: 75, freeUsage: 92, overall: 80,
    },
    featured: false,
    color: "#0078D4",
    launchYear: 2023,
  },
  {
    id: "meta-ai",
    name: "Meta AI",
    logo: "/logos/meta-ai.svg",
    tagline: "AI built into your social life",
    description:
      "Meta's AI assistant powered by Llama models, available inside WhatsApp, Instagram, Facebook, and Messenger. Highly accessible for everyday users.",
    company: "Meta",
    website: "https://www.meta.ai",
    categories: ["Writing", "Research", "Productivity", "Image Generation"],
    bestFor: ["Social media integration", "Quick answers", "Image generation", "Everyday tasks"],
    strengths: [
      "Integrated into Meta apps (WhatsApp, Instagram)",
      "Free image generation",
      "Real-time web search",
      "No separate account needed",
      "Open Llama models",
    ],
    limitations: [
      "Less powerful than frontier models",
      "Privacy concerns within Meta ecosystem",
      "Limited reasoning depth",
    ],
    pricing: {
      free: "Completely free",
      contextWindow: "128K tokens",
    },
    scores: {
      coding: 70, writing: 78, math: 68, research: 72,
      speed: 88, reasoning: 72, creativity: 75, freeUsage: 98, overall: 74,
    },
    featured: false,
    color: "#0866FF",
    launchYear: 2024,
  },
  {
    id: "kimi",
    name: "Kimi",
    logo: "/logos/kimi.svg",
    tagline: "Massive context, boundless memory",
    description:
      "Moonshot AI's assistant known for its enormous context window capability. Excellent for processing entire books, codebases, or research papers in one go.",
    company: "Moonshot AI",
    website: "https://kimi.ai",
    categories: ["Research", "Writing", "Education", "Coding"],
    bestFor: ["Long document processing", "Research summarization", "Multi-file analysis"],
    strengths: [
      "Industry-leading long context",
      "Excellent document analysis",
      "Strong multilingual support",
      "Generous free tier",
      "Vision capabilities",
    ],
    limitations: [
      "Less known for coding tasks",
      "UI primarily in Chinese",
      "Smaller ecosystem",
    ],
    pricing: {
      free: "Generous free tier",
      contextWindow: "1M tokens",
    },
    scores: {
      coding: 75, writing: 80, math: 70, research: 88,
      speed: 75, reasoning: 80, creativity: 72, freeUsage: 85, overall: 78,
    },
    featured: false,
    color: "#7C3AED",
    launchYear: 2024,
  },
  {
    id: "qwen",
    name: "Qwen",
    logo: "/logos/qwen.svg",
    tagline: "Alibaba's open-source frontier model",
    description:
      "Alibaba Cloud's powerful AI model series, open-source and highly competitive with frontier models. Qwen 2.5 excels at coding and multilingual tasks.",
    company: "Alibaba Cloud",
    website: "https://chat.qwen.ai",
    categories: ["Coding", "Writing", "Open Source", "Reasoning"],
    bestFor: ["Multilingual tasks", "Code generation", "Open-source deployment", "API usage"],
    strengths: [
      "Fully open-source models",
      "Excellent code generation",
      "Strong multilingual support (29 languages)",
      "Competitive with GPT-4 on benchmarks",
      "Free API access",
    ],
    limitations: [
      "Less polished UI",
      "Chinese data dominance",
      "Smaller community vs OpenAI",
    ],
    pricing: {
      free: "Qwen Plus free on web",
      paid: "API pay-per-token",
      contextWindow: "128K tokens",
    },
    scores: {
      coding: 90, writing: 78, math: 85, research: 78,
      speed: 80, reasoning: 85, creativity: 70, freeUsage: 88, overall: 82,
    },
    featured: false,
    color: "#FF6A00",
    launchYear: 2024,
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    logo: "/logos/notebooklm.svg",
    tagline: "Your AI-powered research notebook",
    description:
      "Google's AI notebook that lets you upload documents and ask questions directly about them. The Audio Overview feature generates podcast-style summaries.",
    company: "Google",
    website: "https://notebooklm.google.com",
    categories: ["Research", "Education", "Productivity"],
    bestFor: ["Document Q&A", "Study aid", "Research synthesis", "Podcast summaries"],
    strengths: [
      "Source-grounded responses",
      "Audio Overview (podcast generation)",
      "Upload PDFs, docs, websites, videos",
      "Completely free",
      "Excellent for studying",
    ],
    limitations: [
      "Limited to uploaded sources",
      "Not a general-purpose chatbot",
      "No code generation",
    ],
    pricing: {
      free: "Completely free",
      contextWindow: "500K tokens per notebook",
    },
    scores: {
      coding: 20, writing: 78, math: 45, research: 96,
      speed: 78, reasoning: 75, creativity: 65, freeUsage: 99, overall: 72,
    },
    featured: false,
    color: "#34A853",
    launchYear: 2024,
  },
  {
    id: "poe",
    name: "Poe",
    logo: "/logos/poe.svg",
    tagline: "Access every AI in one place",
    description:
      "Quora's AI platform that provides access to multiple models — GPT-4o, Claude, Gemini, and more — in a single interface with custom bot creation.",
    company: "Quora",
    website: "https://poe.com",
    categories: ["Productivity", "Writing", "Coding", "Agents"],
    bestFor: ["Comparing multiple AI models", "Custom AI bots", "All-in-one AI access"],
    strengths: [
      "Access to 20+ AI models in one place",
      "Custom bot creation",
      "Multi-model conversations",
      "Mobile-first experience",
      "Bot monetization for creators",
    ],
    limitations: [
      "Free tier has strict message limits",
      "Premium required for frontier models",
      "Not a standalone model",
    ],
    pricing: {
      free: "Limited messages across models",
      paid: "Poe subscription at $19.99/month",
      contextWindow: "Depends on model",
    },
    scores: {
      coding: 80, writing: 82, math: 75, research: 78,
      speed: 85, reasoning: 80, creativity: 78, freeUsage: 60, overall: 79,
    },
    featured: false,
    color: "#6C63FF",
    launchYear: 2023,
  },
  {
    id: "mistral",
    name: "Mistral",
    logo: "/logos/mistral.svg",
    tagline: "European open-source excellence",
    description:
      "France's frontier AI lab producing powerful open-source models. Mistral Le Chat is fast, multilingual, and strong on coding with a generous free tier.",
    company: "Mistral AI",
    website: "https://chat.mistral.ai",
    categories: ["Coding", "Writing", "Open Source", "Reasoning"],
    bestFor: ["Fast inference", "European data compliance", "Open-source deployment", "Multilingual coding"],
    strengths: [
      "Fully open-source models (Apache 2.0)",
      "Excellent speed and efficiency",
      "Strong multilingual support",
      "GDPR-compliant (EU-based)",
      "Free Le Chat with generous limits",
    ],
    limitations: [
      "Smaller model size than GPT-4",
      "Less multimodal capability",
      "Smaller plugin ecosystem",
    ],
    pricing: {
      free: "Le Chat free with high limits",
      paid: "Mistral Pro at €14.99/month",
      contextWindow: "128K tokens",
    },
    scores: {
      coding: 86, writing: 80, math: 78, research: 76,
      speed: 92, reasoning: 83, creativity: 74, freeUsage: 88, overall: 82,
    },
    featured: false,
    color: "#FF7000",
    launchYear: 2023,
  },
];

// ── Helper functions ──────────────────────────────────────────

export function getAIById(id: string): AIAssistant | undefined {
  return AI_ASSISTANTS.find((ai) => ai.id === id);
}

export function getFeaturedAIs(): AIAssistant[] {
  return AI_ASSISTANTS.filter((ai) => ai.featured);
}

export function getAIsByCategory(category: string): AIAssistant[] {
  if (category === "All") return AI_ASSISTANTS;
  return AI_ASSISTANTS.filter((ai) =>
    ai.categories.includes(category as Category)
  );
}

export function searchAIs(query: string): AIAssistant[] {
  const q = query.toLowerCase().trim();
  if (!q) return AI_ASSISTANTS;
  return AI_ASSISTANTS.filter(
    (ai) =>
      ai.name.toLowerCase().includes(q) ||
      ai.company.toLowerCase().includes(q) ||
      ai.description.toLowerCase().includes(q) ||
      ai.categories.some((c) => c.toLowerCase().includes(q)) ||
      ai.bestFor.some((b) => b.toLowerCase().includes(q))
  );
}
