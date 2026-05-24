# Nebula — Astrology App (local clone)

Minimal notes to run locally

Prerequisites


Quick start

```bash
cd /path/to/nebula-clone-astrology-app
npm install
npm run dev
```
Local URLs

What I changed


Next recommended steps


Happy to implement any of the above — tell me which one to pick next.

# Nebula — Horoscope & Astrology (Clone)

This is a lightweight React + Vite + Tailwind demo of an astrology app (Nebula). It includes:
- Local font support (ArcaneWhispers, Lovalina, 101 Celtic)
- Global, switchable font presets (change one word to swap themes)
- Responsive layout optimized for mobile, tablet, and desktop
- Accessibility improvements for icon-only controls and interactive elements

Quick start
1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
# open the printed URL (usually http://localhost:5173 or 5175)
```

Change global font preset
- Edit `src/main.tsx` and change this single line to one of `default`, `all`, or `minimal`:

```ts
setFontMode('all')
```

Mobile / responsive notes
- The app uses `clamp()`-based fluid type and an `.app-container` utility to adapt to mobile, tablet, and desktop.
- Modals and bottom sheets are optimized for mobile (full-height bottom sheet behavior).

Accessibility
- Icon-only buttons and links have `aria-label` or `title` attributes.

Git / push commands
1. Initialize git (if you haven't already):

```bash
git init
git add -A
git commit -m "chore: add local fonts, responsive layout, and accessibility fixes"
```

2. Create a GitHub repo, then push:

```bash
git remote add origin git@github.com:<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

If you prefer HTTPS:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

If you'd like, I can prepare a finalized commit message or push on your behalf (requires credentials/access from your side).
