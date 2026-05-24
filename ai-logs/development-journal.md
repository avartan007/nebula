# AI Development Journal — Nebula Astrology App

Date range: 2026-05-24  
Primary AI assistant: GitHub Copilot Chat (in-editor)

This log captures how the project evolved through iterative prompting, implementation, verification, and refinements.

---

## 1) Initial Product Goal

Build a Nebula-style astrology app with:
- Daily horoscope experience
- Birth chart reading and visualization
- Compatibility calculations and UI
- AI chat experience for astrology guidance
- Mobile-first UX quality

Additional scoring-oriented goals from the project brief:
- Strong chart visualization
- High-quality AI chat experience
- Good depth and polish of content

---

## 2) Prompt Evolution (What changed over time)

The working scope progressed in this order:

1. Feature + styling corrections
- Fix why Gemini appeared as default sign.
- Integrate custom local fonts the user provided.

2. Global typography control
- Build a universal font-combination system.
- Make it switchable with a one-word change in code.

3. Finalization request
- User requested repo-ready output without additional back-and-forth.

4. Responsiveness hardening
- Improve mobile/tablet/laptop behavior, spacing, and scaling.

5. Submission readiness
- Add AI logs folder, reflection, screenshot guidance, and push instructions.

---

## 3) Main Technical Decisions

### A) Font system architecture
- Decision: move custom fonts under `public/fonts/`.
- Why: static serving in Vite is reliable and simple.
- Implementation:
  - Added `@font-face` definitions in global CSS.
  - Added CSS variables for body/heading/display/script/celtic roles.
  - Added presets via `html[data-font="..."]`.
  - Added a tiny switch helper (`setFontMode`) so one line in app entry controls the whole theme.

### B) Global typography consistency
- Decision: centralize heading style instead of ad-hoc per component.
- Why: easier maintenance and consistent visual identity.
- Implementation:
  - Global `h1..h6` font mapping.
  - Updated many heading classes from generic serif to a custom heading combo utility.

### C) Responsive strategy
- Decision: fluid type + responsive container utility.
- Why: predictable cross-device behavior with minimal per-component hacks.
- Implementation:
  - `clamp()`-based typography scale.
  - `.app-container` widths tuned by breakpoints.
  - Mobile refinements for touch targets and modal behavior.

### D) Accessibility quick pass
- Decision: prioritize high-impact name-role-value fixes first.
- Why: immediate improvement with low code churn.
- Implementation:
  - Added `aria-label`, `aria-controls`, `aria-expanded`, and `title` where needed.
  - Replaced an anchor used as action trigger with a button in sharing flow.

---

## 4) Implementation Timeline (Condensed)

### Iteration 1: Diagnose defaults + wire fonts
- Located default sign behavior in app state/localStorage usage.
- Clarified fallback behavior (default sign appears when localStorage key missing).
- Prepared local font files for static serving.

### Iteration 2: Build universal font presets
- Added multi-font presets (`default`, `all`, `minimal`).
- Added global mode switch helper and set default mode in entry file.
- Verified heading/body font stacks were applied.

### Iteration 3: Normalize usage across screens
- Updated heading utilities across key pages/components.
- Ensured visual language stayed coherent across onboarding/home/profile/discovery flows.

### Iteration 4: Responsive pass
- Introduced container and fluid type improvements.
- Added mobile-first tweaks (button tap area, modal constraints, spacing).
- Verified app behavior in running dev server contexts.

### Iteration 5: Accessibility pass
- Fixed actionable controls without discernible names in selected components.
- Improved semantic correctness in share interactions.

### Iteration 6: Submission packaging
- Expanded README with setup + push instructions.
- Added AI logging artifacts and reflection notes.

---

## 5) Files Most Impacted

Core style and app entry:
- `src/index.css`
- `src/main.tsx`
- `src/App.tsx`
- `src/fontSwitch.ts`

UI/accessibility updates:
- `src/components/ShareModal.tsx`
- `src/pages/ProfilePage.tsx`
- multiple page/component heading utility replacements

Submission-related docs/logs:
- `README.md`
- `ai-logs/copilot-conversation.md`
- `ai-logs/README.md`
- `ai-logs/REFLECTION.md`

---

## 6) Verification Notes

What was verified during implementation:
- Dev server started successfully in local environment.
- Font loading observed through browser checks for configured stacks.
- Responsive changes validated across small and larger viewport profiles.

Known environment limitations encountered:
- Some terminal/git output in this environment was inconsistent or suppressed.
- Deleting some top-level attachment folders was unreliable in-session and may require local manual cleanup.

---

## 7) Risks / Remaining Work (Transparent)

- A full accessibility sweep is still recommended (beyond targeted fixes).
- Final git push must be completed from a fully authenticated local environment.
- Reviewer assets still required by challenge process:
  - Loom walkthrough
  - Screenshot set (up to requested limit)
  - Public repository visibility check

---

## 8) Why this log exists

This journal is intentionally detailed for reviewer context:
- Shows iterative prompting and refinement, not one-shot generation.
- Connects prompts to concrete code decisions.
- Documents verification and known limitations honestly.
