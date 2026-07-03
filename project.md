# PROJECT.md

# AI Nexus
### Cinematic AI Assistant Portal

Version: 1.0

---

# Vision

Build an award-worthy cinematic frontend website that serves as a central hub for accessing the world's best free AI assistants.

The website should NOT feel like a simple directory or collection of links.

Instead, it should feel like entering an interactive AI universe.

The entire experience should be immersive, premium, smooth, futuristic, and highly animated.

The quality target is similar to websites featured on:

- Awwwards
- Apple
- Stripe
- Linear
- Vercel
- Framer

Every section should feel alive.

The website is frontend-only.

There is NO backend.

There is NO authentication.

There is NO database.

Everything should be deployable directly to Vercel.

---

# Primary Goal

Allow users to quickly discover and launch the best AI tools from one beautiful portal.

Examples include:

• ChatGPT
• Claude
• Gemini
• Perplexity
• DeepSeek
• Kimi
• Qwen
• Grok
• Microsoft Copilot
• Meta AI
• Mistral
• NotebookLM
• Poe

Each tool links directly to its official website.

---

# User Experience

The website should feel like entering an AI operating system.

It should create curiosity.

It should encourage exploration.

Animations should never feel excessive.

Smoothness is more important than speed.

Every transition should feel intentional.

---

# Design Language

Dark futuristic.

Minimal.

Premium.

Elegant.

Glassmorphism.

Neumorphism only where appropriate.

Soft glowing lights.

Neural network inspired.

Large typography.

Lots of breathing room.

No clutter.

---

# Color Palette

Background

#050505

Secondary

#101010

Card

#171717

Glass

rgba(255,255,255,0.05)

Borders

rgba(255,255,255,0.08)

Primary

#6EE7FF

Secondary Accent

#8B5CF6

Highlight

#00E5FF

Danger

#FF4D67

Success

#00D084

Text

White

Secondary Text

#B0B0B0

---

# Typography

Headings

Space Grotesk

Body

Inter

Large headlines

80-120px desktop

Responsive typography.

---

# Technology Stack

Next.js

TypeScript

TailwindCSS

GSAP

Framer Motion

Lenis

React Icons

Lottie

shadcn/ui

Three.js (only if necessary)

React Three Fiber (optional)

Vercel deployment

---

# Performance Requirements

Lighthouse

95+

Animations must remain smooth.

Avoid unnecessary rerenders.

Use lazy loading.

Optimize images.

No heavy dependencies unless necessary.

---

# Folder Structure

src/

components/

layout/

hero/

navbar/

footer/

ai/

comparison/

stats/

search/

timeline/

background/

animations/

hooks/

lib/

constants/

data/

styles/

public/

logos/

videos/

fonts/

---

# Navigation

Sticky transparent navbar.

Logo left.

Navigation center.

Launch button right.

Navigation items

Home

Explore

Compare

Timeline

About

---

# Hero Section

Full viewport.

Animated background.

Neural particles.

Aurora gradient.

Headline

"The AI Universe"

Subheading

"One portal to access the world's most powerful AI assistants."

Buttons

Explore AI

Launch Now

Animated scroll indicator.

Text reveal animation.

Background slowly moves.

---

# AI Universe Section

This is the core of the website.

Display AI assistants as floating premium cards.

NOT boring grid cards.

Cards should gently float.

Hover effects

Glow

Scale

Glass blur

Shadow

Click animation

Each card includes

Logo

Name

Description

Best use cases

Visit button

Favorite button (localStorage only)

---

# Search

Instant search.

Search by

Name

Category

Capability

Company

Realtime filtering.

---

# Categories

Coding

Writing

Research

Education

Image Generation

Video

Productivity

Reasoning

Agents

Open Source

---

# AI Detail Modal

Animated modal.

Contains

Large logo

Overview

Strengths

Weaknesses

Context Window

Free Plan

Paid Plan

Best For

Official Website Button

Close animation

---

# Compare Section

Interactive comparison.

Animated bars.

Metrics

Coding

Writing

Math

Research

Speed

Reasoning

Context Window

Creativity

Free Usage

Overall

Do NOT pretend scores are scientific.

Use qualitative ratings with a clear disclaimer.

---

# Timeline

Interactive timeline.

2022

ChatGPT

2023

Claude

Perplexity

2024

Gemini

DeepSeek

Kimi

Qwen

Grok

Animated while scrolling.

---

# Statistics Section

Animated counters.

Examples

15+

AI Assistants

100%

Official Links

0

Signups Required

1

Beautiful Portal

---

# Background

Entire website should have

Particles

Aurora

Grid

Noise

Gradient Mesh

Mouse Glow

Everything subtle.

Nothing distracting.

---

# Cursor

Replace default cursor.

Small glowing orb.

Hover enlarges cursor.

Buttons become magnetic.

---

# Animations

Use GSAP heavily.

Use ScrollTrigger.

Use Framer Motion where appropriate.

Animation principles

Fade

Scale

Blur

Rotate

Parallax

Reveal

Text Split

Stagger

Floating

Magnetic Buttons

Page Transitions

Never overuse animation.

---

# Accessibility

Keyboard navigation.

Visible focus.

High contrast.

Semantic HTML.

Reduced motion support.

ARIA labels.

---

# Responsive Design

Desktop first.

Tablet.

Mobile.

No horizontal scrolling.

Animations adapted for touch devices.

---

# AI Data

Store AI information inside

src/data/ai.ts

Each AI object should contain

id

name

logo

description

company

website

categories

bestFor

strengths

limitations

pricing

featured

color

---

# Initial AI List

ChatGPT

Claude

Gemini

Perplexity

DeepSeek

Kimi

Qwen

Microsoft Copilot

Meta AI

NotebookLM

Poe

Mistral

Grok

---

# Footer

Simple.

Elegant.

Links

GitHub

Portfolio

LinkedIn

Contact

Small quote

"Explore intelligence without limits."

---

# Code Quality

Strict TypeScript.

Reusable components.

No duplicated code.

Meaningful variable names.

Comments only where necessary.

No inline styles.

Prefer composition over duplication.

---

# Deployment

Deploy to Vercel.

Static export compatible if possible.

Environment variables only if absolutely required.

---

# Future Roadmap

Version 2

Recent AI news

Favorites

Bookmarks

AI search recommendations

Dark/light themes

Keyboard shortcuts

AI collections

Version 3

Voice search

Animated AI galaxy

3D universe

Interactive constellations

Personal dashboard

---

# Development Phases

## Phase 1
Project setup

Install dependencies

Configure Tailwind

Configure fonts

Create layout

Navigation

Footer

Theme

## Phase 2

Hero

Particles

Aurora

Animations

Responsive layout

## Phase 3

AI cards

Search

Categories

Data layer

Modals

## Phase 4

Comparison

Timeline

Statistics

Hover interactions

## Phase 5

Accessibility

Performance

SEO

Optimization

Deployment

---

# Coding Instructions for Claude

When generating code:

- Prefer clean architecture.
- Build reusable components.
- Keep components small and focused.
- Avoid overly large files.
- Explain major architectural decisions in comments only when helpful.
- Use TypeScript strictly.
- Use Tailwind utility classes consistently.
- Ensure every feature works before moving to the next.
- Do not generate placeholder code if a working implementation is feasible.
- Favor maintainability and readability over cleverness.

---

# Success Criteria

The finished project should feel like a premium, award-worthy experience rather than a typical landing page.

A visitor should be able to:
1. Instantly understand the purpose of the site.
2. Explore AI assistants through beautiful interactions.
3. Search and filter tools effortlessly.
4. Compare assistants at a glance.
5. Launch any AI with a single click.
6. Enjoy smooth, cinematic animations across desktop and mobile.

The final result should be polished enough to showcase in a professional frontend portfolio and deploy on Vercel without requiring any backend services.