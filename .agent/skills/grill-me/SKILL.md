---
name: grill-me
description: Use at the start of any new project or ambiguous feature (/grill-me). Inspects the codebase first, interviews the user one question at a time with recommended defaults, and produces SPEC.md.
---

# Skill: `/grill-me` — Spec-Driven Discovery Interview

## When to Trigger
* User invokes `/grill-me`, mentions a new app/feature idea, or requirements have architectural/behavioral ambiguity.

## Step-by-Step Procedure
1. **Inspect Existing Codebase First (`agy-fast-io`):** Read `AGENTS.md`, relevant `index.ts` contracts, and existing schemas. Never ask the user anything the codebase already answers.
2. **Identify Ambiguity Gaps:** List the critical unknowns (users/roles, bounded contexts, data model, offline/sync needs, auth/RBAC, edge cases, non-goals).
3. **Interview One Question at a Time:**
   * Ask **only ONE focused question per turn** so the user is never overwhelmed.
   * Always provide 2–3 concrete options and mark your best engineering choice with **`(Recommended)`** plus a 1-line rationale.
4. **Stop When Settled:** Once every high-impact architectural and behavioral decision is resolved (typically 3–6 targeted questions), summarize the decisions clearly.
5. **Generate `SPEC.md`:** Write `SPEC.md` following `docs/templates/SPEC.template.md`.
6. **Next Handoff:** Ask the user to confirm `SPEC.md`, then offer to run `.agent/skills/plan-and-contract/SKILL.md` (`/plan`).
