---
name: frontend-design
description: Use ONLY for greenfield UI builds, landing pages, portfolios, new screens, or establishing a design system before writing frontend code. Covers visual thesis, mockup-before-code (Nano Banana / Stitch MCP), editorial typography, color tokens, and WCAG 2.1 AA accessibility. Do NOT use for auditing, polishing, or animating an existing UI (use ui-polish instead).
---

# Skill: Frontend Design (Greenfield UI, Landing Pages & Design Systems)

## When to Trigger
* Starting a new web app, dashboard, landing page, portfolio, or component library from scratch before scaffolding UI components.

## Step-by-Step Procedure
1. **Commit to a Visual Thesis First (Kill Generic Defaults):** Before writing React/Tailwind/CSS, write a concise 5-line design direction covering:
   * **Aesthetic Direction & Mood** (avoid generic purple-blue gradient blobs, cookie-cutter 3-column icon grids, and cluttered navbars)
   * **Editorial Typography & Scale** (distinctive display vs. body font pairing, bold scale jumps, tight headline tracking, generous body line-height, `tabular-nums` for metrics)
   * **Curated Color Token System** (`bg-canvas`, `bg-surface`, `text-primary`, `text-muted`, `border-subtle`, `accent`, `danger`, `warning`, `success` across light/dark modes)
   * **Spatial Rhythm & Narrative Pacing** (asymmetric section flow, purposeful whitespace, container widths, breakpoint grid)
   * **Signature Craft Detail** (one memorable visual anchor for the brand)
2. **Mockup-Before-Code Loop (Scoped MCP Usage):**
   * When Antigravity's built-in `image-generator` subagent (or **Google Stitch via MCP**) is available, generate and confirm a visual mockup before writing component code.
   * **MCP Scoping Rule:** Enable and call Stitch MCP tools **only while this skill is active** so design-tool schemas do not bloat non-UI orchestration turns.
3. **WCAG 2.1 AA Accessibility & UX Ergonomics (Mandatory):**
   * Enforce **4.5:1** minimum contrast for normal text and **3:1** for large text and UI controls; never convey state by color alone.
   * Use semantic HTML landmarks (`<header>`, `<main>`, `<nav>`, `<button>` vs. `<a>`), ARIA labels on icon-only controls, and full keyboard operability with visible `:focus-visible` rings.
   * Keep forms frictionless with smart defaults, inline validation near offending fields, and clear recovery actions.
4. **Tokenized Implementation & Complete States:**
   * Define semantic CSS variables / Tailwind tokens first so parallel `/swarm` workers stay visually consistent.
   * Implement all five UI states per view: **Default, Loading (skeleton), Empty, Error, and Success**, and optimize assets/fonts for sub-second load (prefer Astro/SSG for static landing pages per `docs/TECH_STACK_MATRIX.md`).
5. **Hand Off to Built-In Browser Verification:** Delegate Antigravity's built-in `browser` subagent (`/browser`, paired with `.agent/skills/ui-polish/SKILL.md` for post-build refinement).
