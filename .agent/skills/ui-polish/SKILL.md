---
name: ui-polish
description: Use ONLY for auditing, refining, or animating an existing UI after initial implementation, or when addressing visual screenshot annotations. Covers spacing, alignment, visual hierarchy, edge-case states, Emil Kowalski-style fluid motion, springs, GPU-composited transitions, and prefers-reduced-motion. Do NOT use for greenfield UI builds or design-system creation (use frontend-design instead).
---

# Skill: UI Polish (Refinement Audit, Micro-Interactions & Motion Craft)

## When to Trigger
* Auditing an existing UI for visual polish, fixing cluttered or "AI-generated" layouts, acting on annotated screenshots (`POST_BUILD_REVIEW.md`), or adding tactile motion and transitions to interactive components (drawers, modals, toasts, tabs, toggles).

## Part 1: Visual Refinement & Consistency Audit
1. **Hierarchy & Scannability:** Enforce one clear primary action per viewport; strip competing borders, excess badges, and noisy drop shadows.
2. **Spacing & Alignment Discipline:** Enforce a strict 4px/8px spacing grid; fix optical alignment of icons with text, card padding consistency, and numeric column alignment (`tabular-nums`).
3. **Typography Craft:** Fix cramped line heights, orphan headings, and inconsistent font weights.
4. **Interactive & Edge-Case States:** Verify hover, active, `focus-visible`, disabled, and loading states on every control; stress-test long strings, zero-item empty states, mobile viewports, and horizontal overflow.
5. **Visual Annotation Mapping:** When the user annotates a screenshot, convert each callout into a concrete checklist item before editing code.

## Part 2: Motion, Springs & Micro-Interactions
1. **Purposeful, Not Decorative:** Every transition must clarify spatial continuity, confirm user action, or mask perceived latency. Never animate static content for decoration.
2. **Natural Physics Over Linear Easing:** Use spring physics or crisp ease-out curves (`cubic-bezier(0.22, 1, 0.36, 1)`) with snappy durations (`150ms–250ms` for micro-interactions; `250ms–350ms` for sheets/drawers).
3. **Interruptibility:** Animations must reverse or retarget smoothly mid-flight without locking interactive controls.
4. **GPU-Composited Properties Only:** Animate `transform` and `opacity` exclusively; avoid layout-thrashing properties (`width`, `height`, `top`, `left`).
5. **Respect Reduced Motion:** Always honor `@media (prefers-reduced-motion: reduce)` by replacing spatial movement with instant changes or subtle opacity fades.

## Verification Handoff
Delegate `.agents/agents/browser-subagent.md` as an isolated subagent to re-capture desktop/mobile screenshots and confirm every polish and motion change visually.
