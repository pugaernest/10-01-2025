# FiziMate – PRD

## Original problem statement
Educational physics website (Romanian) for 11th-grade high-school students covering:
kinetic-molecular theory, thermodynamics, states of matter, electrostatics, electric current.
Sections: Home, Chapters, Theory, Formulas, Experiments, Quizzes.
Modern colors (blue/white/neon), subtle animations, chapter icons, "Learn Quick / Summary" button per lesson, simple navigation, mobile responsive.

## Architecture
- React 19 (CRA + craco) frontend, FastAPI + MongoDB backend (template kept untouched – static content site, no backend needed for current scope).
- Routes: `/`, `/capitole`, `/capitol/:slug`, `/quiz/:slug`, 404.
- Local storage persists completed lessons + best quiz scores (keys `fizimate.progress.v1`, `fizimate.scores.v1`).
- Animations via `framer-motion`, icons via `lucide-react`, UI primitives from shadcn (`Button`, `Tabs`, `Sheet`, `Progress`, `Sonner`).
- Typography: Outfit (headings) + Manrope (body) + JetBrains Mono (formulas).

## User personas
- 11th-grade Romanian students preparing for tests / understanding physics intuitively.
- Optional: teachers using it as quick recap reference.

## Core requirements (static)
1. Clear theory grouped by chapter with sub-sections.
2. Important formulas displayed in mono blocks with notes.
3. Real-life experiments / applications per chapter.
4. Per-chapter quiz with explanations and best-score tracking.
5. "Învață rapid / Rezumat" sheet for quick recap.
6. Mobile responsive (Sheet-based mobile nav).

## Implemented (Dec 2025)
- 5 full chapters with theory, ≥4 formulas, ≥3 experiments, 4-question quiz each.
- Home page (hero + features + chapter grid + 3-step funnel).
- Chapters listing page with global formulas + experiments sections.
- Chapter detail with Tabs (Theory/Formulas/Experiments), Mark-as-studied with toast, side-sheet Quick Summary, prev/next navigation.
- Quiz player with confirm → reveal explanation → next, animated transitions, final score screen, restart, best-score persisted, auto-mark-complete at ≥60%.
- Header with sticky blur, mobile sheet menu, logo, NavLinks, primary CTA.
- Footer with chapter shortcuts.
- Tested end-to-end via Playwright (testing_agent_v3, 100% pass).

## Backlog
- P1: SEO meta tags & Open Graph per chapter.
- P1: Search bar across formulas/theory.
- P2: Optional dark-mode toggle.
- P2: AI tutor chat (Emergent LLM key) for free-form questions.
- P2: Authenticated accounts (Emergent Google Auth) for cross-device progress.
- P2: Printable cheat-sheet (PDF) per chapter.
- P2: Spaced-repetition mode for quiz questions.

## Known minor issue
- shadcn Sheet (right side) visually overflows the right edge slightly on very wide viewports during animation. Functionality unaffected.
