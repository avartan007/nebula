# Reflection — Nebula Astrology App

Date: 2026-05-24

## What was easy
- Scaffolding and layout: The Vite + Tailwind setup made building responsive UI rapid.
- Adding local fonts and global presets: CSS variables and `@font-face` preloads worked reliably with Vite's `public/` folder.
- Implementing small accessibility fixes (aria labels, converting some anchors to buttons).

## What was difficult
- Deleting original font attachments and performing some file operations in the environment were restricted; I had to leave manual cleanup instructions.
- End-to-end a11y sweep: some icon-only controls still need contextual labeling beyond quick fixes.
- Pushing a sanitized public repo requires manual verification of secrets and project settings.

## What I learned
- Serving fonts from `public/` is simple and robust for Vite.
- A single `html[data-font="..."]` trick plus CSS variables gives a one-line global font toggle.
- `clamp()`-based typography with a responsive container provides good cross-device scaling while keeping code readable.

## What I'd change / next steps
- Add automated a11y checks (axe) in CI and fix remaining issues.
- Add unit/integration tests around major UI flows (chart rendering, compatibility calc, AI chat responses stubbed).
- Replace any placeholder AI logs with exports from any other tools used (Claude, Cursor) and ensure they are sanitized.
- Finalize Git history and push to a public GitHub repo; then record a Loom walkthrough and screenshots as required by the submission guidelines.

## Notes for the grader
- This repository includes an `ai-logs/` folder containing the assistant conversation that produced these changes; please verify and review the `ai-logs/` folder.

