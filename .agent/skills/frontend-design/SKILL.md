---
name: frontend-design
description: Use before building any new frontend screen, component library, or web app. Commits to a deliberate visual thesis and mockup-before-code loop (Nano Banana / Google Stitch via MCP) to prevent generic AI UIs.
---

# Skill: Frontend Design (Visual Thesis & Mockup-Before-Code)

## When to Trigger
* Creating a new web application, dashboard, marketing page, or major UI feature from scratch.

## Step-by-Step Procedure
1. **Commit to a Visual Thesis First (No Generic Defaults):** Before writing React/Tailwind/CSS, write a concise 5-line design direction covering:
   * **Aesthetic Direction & Mood** (e.g., editorial minimal, high-density operational tool, tactile hardware-inspired POS)
   * **Typography System** (display vs. body font pairing, numeric tabular figures for data)
   * **Color Hierarchy** (surface tokens, primary accent, semantic status colors)
   * **Spatial Rhythm & Layout Grid** (density, container widths, breakpoint strategy)
   * **Signature Detail** (one memorable craft detail that anchors the brand)
2. **Mockup-Before-Code Loop:** When image generation or **Google Stitch via MCP** is available, generate/review a visual mockup first and confirm layout direction with the user before scaffolding components.
3. **Tokenized Implementation:** Define semantic CSS variables / Tailwind theme tokens first so colors, radii, spacing, and typography stay consistent across `/swarm` frontend workers.
4. **State Completeness:** Design and implement all five UI states for every view: **Default, Loading (skeleton), Empty, Error, and Success**.
5. **Hand Off to Visual Verification:** Pair with `.agents/agents/browser-subagent.md` and `.agent/skills/impeccable/SKILL.md` after implementation.
