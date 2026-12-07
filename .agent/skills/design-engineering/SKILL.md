---
name: design-engineering
description: Emil Kowalski-inspired design engineering skill for fluid micro-interactions, physics-based springs, tactile UI polish, and purposeful motion.
---

# Skill: Design Engineering (Motion, Springs & Micro-Interactions)

## When to Trigger
* Implementing interactive components (drawers, modals, toasts, tabs, toggles, drag-and-drop, transitions) where tactile feel and polish elevate usability.

## Motion & Interaction Principles
1. **Purposeful, Not Decorative:** Every animation must clarify spatial continuity, confirm user action, or mask perceived latency. Never animate static elements just to add movement.
2. **Natural Physics Over Linear Easing:** Prefer spring curves or crisp ease-out curves (`cubic-bezier(0.22, 1, 0.36, 1)`) for entrances and snappy durations (`150ms–250ms` for micro-interactions; `250ms–350ms` for layout sheets/drawers).
3. **Interruptibility:** Animations must respond smoothly if the user clicks again or reverses direction mid-flight (avoid locking UI controls during cosmetic transitions).
4. **GPU-Composited Properties Only:** Animate `transform` and `opacity` instead of layout-thrashing properties (`width`, `height`, `top`, `left`).
5. **Respect Reduced Motion:** Always honor `@media (prefers-reduced-motion: reduce)` by replacing spatial movement with instant or subtle opacity fades.
