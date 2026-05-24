# Nebula — Horoscope & Astrology

Nebula is a modern astrology web app focused on daily guidance, personalized chart insights, compatibility readings, and AI-assisted discovery.

It is built as a polished, responsive experience for mobile, tablet, and desktop with a strong visual identity and lightweight architecture.

## Highlights

- Daily, weekly, and monthly horoscope experiences.
- Birth chart insights with Sun, Moon, and Rising context.
- Compatibility visuals and scoring flows.
- AI astrologer chat concept and structured content scaffolding.
- Saved profile experience with notifications and premium feature presentation.
- Global typography mode switch with local custom font support.
- Mobile-first responsive layout and improved touch ergonomics.
- Accessibility improvements for interactive controls.

## Core Features

### 1) Horoscope Experience
- Personalized horoscope surfaces based on selected sign.
- Daily tarot, affirmations, transit highlights, and lucky items modules.
- Profile-level notification preference controls.

### 2) Birth Chart Journey
- Onboarding and chart data flow to capture user context.
- Birth chart page + chart wheel visualization component.
- Sign-level and house/planet style content structure for readable insights.

### 3) Compatibility
- Compatibility ring + grid components for relationship snapshots.
- Pairing logic and guided interpretation flow.

### 4) AI Astrologer Layer
- Dedicated chat page with structured mock data pipeline for responses.
- Designed for personalized relationship/self-discovery prompts.

### 5) Profile & Personalization
- Profile card with sign identity, moon/rising context, and usage stats.
- Share modal, premium teaser section, and account action panel.
- Easily switch sign and re-run personalization state.

## UI / UX Improvements Included

- Cleaner default typography (simple medium/bold styling).
- Optional decorative font modes still available when needed.
- Fluid `clamp()` typography scale across viewport sizes.
- Shared `.app-container` for balanced desktop/tablet/mobile layout width.
- Mobile modal sizing and larger touch targets for better ergonomics.

## Tech Stack

- React 19
- TypeScript 5
- Vite 7
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React icons

## Project Structure

- `src/pages`: route-level screen experiences.
- `src/components`: reusable UI blocks and visual widgets.
- `src/data`: static/mock datasets for horoscopes, chart, zodiac, and chat.
- `src/utils`: utility helpers and schema validation.
- `public/fonts`: local custom font assets.
- `ai-logs`: AI-assisted development logs and reflection artifacts.

## Getting Started

### Prerequisites
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

### Install

```bash
npm install
```

### Run Dev Server

```bash
npm run dev
```

Open the URL shown by Vite (commonly `http://localhost:5173` or `http://localhost:5175`).

## Scripts

```bash
npm run dev         # start local dev server
npm run dev:host    # expose dev server on local network
npm run build       # production build
npm run preview     # preview production build
npm run type-check  # TypeScript type checking
npm run lint        # ESLint checks
npm run format      # Prettier formatting
npm run test        # Vitest tests
```

## Font Modes (One-Word Switch)

In `src/main.tsx`, change one word in:

```ts
setFontMode('default')
```

Available modes:
- `default`: simple, clean Inter-based typography (recommended).
- `all`: decorative mode using all imported custom fonts.
- `minimal`: simplified Inter-only mode.

## Accessibility Notes

- Icon-only actions include labels/titles where relevant.
- Interactive controls were updated toward stronger semantic behavior.
- Additional full-project accessibility audits can be layered in CI.

## AI Logs for Review

Submission artifacts are stored in `ai-logs/`:
- `ai-logs/copilot-conversation.md`
- `ai-logs/development-journal.md`
- `ai-logs/REFLECTION.md`
- `ai-logs/README.md`

## Deployment / GitHub

### First-time repository setup

```bash
git init
git add -A
git commit -m "feat: initial Nebula astrology app release"
```

### Push to GitHub (HTTPS)

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

### Push to GitHub (SSH)

```bash
git remote add origin git@github.com:<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

## Roadmap

- Add backend persistence for chat sessions and chart history.
- Add deeper chart calculations and advanced transit timelines.
- Add CI a11y checks and end-to-end flow tests.
- Add richer premium-only insight modules.

---

Built for polished astrology storytelling, mobile-first usability, and strong reviewer-ready documentation.
