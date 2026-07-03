# AI Nexus — The AI Universe Portal

AI Nexus is a futuristic, highly interactive dashboard portal designed to explore, search, and compare the world's most powerful AI assistants. Built with a dark glassmorphic design theme, the portal aims to feel like entering a live AI universe.

---

## ⚡ Tech Stack

- **Core**: Next.js 14 (App Router), React 19, TypeScript
- **Styling**: TailwindCSS v4 (using `@theme inline` in CSS to manage design system variables directly)
- **Interactivity & Motion**:
  - **Framer Motion**: Smooth entry reveals, list filters, active spring layout indicators, and modal scales.
  - **Lenis**: Smooth scroll framework synced across pages.
  - **Canvas 2D**: Performance-focused neural network particle chain in the background.

---

## 📁 Key Directories & Architecture

```text
src/
├── app/
│   ├── globals.css          # Design system, core resets, focus indicators, variables
│   ├── layout.tsx           # Layout wrapper (fonts, metadata, SkipLink, client wrapper)
│   └── page.tsx             # Home landing page organizing all sections
├── components/
│   ├── animations/
│   │   └── CustomCursor.tsx # Lagging dual-ring custom cursor with hover scaling
│   ├── background/
│   │   ├── AuroraGradient.tsx # Drifting radial glow blobs
│   │   ├── GridOverlay.tsx    # Dot grid vector background
│   │   ├── MouseGlow.tsx      # Hover light element following pointer with RAF
│   │   └── NeuralCanvas.tsx   # Dynamic particle connection grid via Canvas 2D
│   ├── layout/
│   │   ├── ClientProviders.tsx # SSR boundary wrapper for dynamic client imports
│   │   ├── Navbar.tsx         # sticky glass navbar with mobile drawer
│   │   ├── Footer.tsx         # minimal dark footer with quote trigger
│   │   ├── SkipLink.tsx       # skip-to-content keyboard accessibility
│   │   └── SmoothScroll.tsx   # Lenis wrapper configuration
│   ├── hero/
│   │   ├── HeroSection.tsx    # landing screen with parallax and stats summary
│   │   ├── HeroText.tsx       # staggered letter split CSS reveal
│   │   └── ScrollIndicator.tsx # animated mouse scroll indicator
│   ├── ai/
│   │   ├── AISection.tsx      # search orchestrator, filters, grid, modal state
│   │   ├── AICard.tsx         # premium interactive floating cards
│   │   ├── AIGrid.tsx         # responsive layout with AnimatePresence
│   │   └── AIDetailModal.tsx  # modal detail popover with scroll-locks
│   ├── comparison/
│   │   ├── CompareSection.tsx # side-by-side selection and ratings comparison
│   │   ├── AISelector.tsx     # dropdown model selector with keyboard Arrow keys nav
│   │   └── MetricBar.tsx      # split double-sided score progress bar
│   ├── timeline/
│   │   ├── TimelineSection.tsx # chronological history gradient track
│   │   └── TimelineEvent.tsx   # milestone cards alternating layout
│   └── stats/
│       └── StatsSection.tsx   # grid stats with animated count-up numbers
├── data/
│   ├── ai.ts                # AI Assistant specifications, data entries, filters
│   └── timeline.ts          # Milestones list data structures
├── hooks/
│   ├── useLocalStorage.ts   # state persistence helper (used in favorites)
│   ├── useMousePosition.ts  # cursor coordinate state
│   ├── useReducedMotion.ts  # checks system accessibility settings
│   └── useScrollProgress.ts # scroll listener for sticky nav trigger
└── lib/
    ├── constants.ts         # static site configurations, navigation lists, category types
    └── utils.ts             # Tailwind class merges and debounce utility
```

---

## 🛠️ Instructions for Future Updates

### 1. How to Add a New AI Assistant
To add a new AI model to the platform:
1. Open [src/data/ai.ts](file:///c:/Users/rayan/Documents/projects/AI%20Assistant%20Portal/src/data/ai.ts).
2. Append a new object inside `AI_ASSISTANTS` complying with the `AIAssistant` interface:
   ```typescript
   {
     id: "my-ai",
     name: "My AI",
     logo: "/logos/my-ai.svg",
     tagline: "Slogan here",
     description: "Details here...",
     company: "Developer Name",
     website: "https://my-ai.com",
     categories: ["Coding", "Reasoning"], // Must belong to Category union type
     bestFor: ["Specific task 1", "Specific task 2"],
     strengths: ["Strength 1", "Strength 2"],
     limitations: ["Limitation 1", "Limitation 2"],
     pricing: {
       free: "Free tier description",
       paid: "$20/month",
       contextWindow: "128K tokens"
     },
     scores: {
       coding: 85, writing: 70, math: 80, research: 75,
       speed: 90, reasoning: 85, creativity: 60, freeUsage: 80, overall: 80
     },
     featured: false,
     color: "#FF5533", // Accent color used for glows and selector rings
     launchYear: 2026
   }
   ```
3. Generate a placeholder vector logo at `public/logos/my-ai.svg` with matching colors so that resources resolve.

### 2. How to Edit Comparison Criteria & Metrics
To add, edit, or remove comparison metrics:
1. Open [src/lib/constants.ts](file:///c:/Users/rayan/Documents/projects/AI%20Assistant%20Portal/src/lib/constants.ts).
2. Edit the `COMPARISON_METRICS` array:
   ```typescript
   export const COMPARISON_METRICS = [
     { key: "coding",     label: "Coding" },
     // Add new metrics here
   ] as const;
   ```
3. Update `AIScores` interface in [src/data/ai.ts](file:///c:/Users/rayan/Documents/projects/AI%20Assistant%20Portal/src/data/ai.ts) to match the new metric keys.
4. Fill in rating estimates for all model entries in `AI_ASSISTANTS`.

### 3. How to Add a Milestone to the Timeline
1. Open [src/data/timeline.ts](file:///c:/Users/rayan/Documents/projects/AI%20Assistant%20Portal/src/data/timeline.ts).
2. Append a new milestone entry into `TIMELINE_EVENTS`:
   ```typescript
   {
     id: "my-event-id",
     year: 2026,
     month: "June",
     name: "Model Release Name",
     company: "Developer Name",
     aiId: "my-ai", // References AI_ASSISTANTS id
     description: "Milestone detail overview...",
     milestone: "Short Badge Label",
     color: "#FF5533" // Brand hex
   }
   ```

---

## ♿ Design & Accessibility Guidelines

- **Focus Outlines**: Styled globally in `globals.css` using `:focus-visible` with `#6EE7FF` color rings. Avoid modifying outline-offsets locally unless needed for circular shapes.
- **Dynamic Elements**: Heavy animation loops (like custom cursor or mouse glow) should not use React state re-renders. Use `useRef` and mutated direct inline element styles inside `requestAnimationFrame` hooks to prevent paint lag.
- **Accessibility Checks**:
  - Confirm keyboard focus rings are visible on dropdown toggles, modal closes, cards, and text inputs.
  - Test keyboard drawer traversal in mobile navigation views.
  - Wrap layouts inside the `SkipLink` component to ensure keyboard bypass options.

---

## 🖥️ Local Commands

Run development server:
```bash
npm run dev
```

Check TypeScript verification:
```bash
npx tsc --noEmit
```

Build production bundle:
```bash
npm run build
```
