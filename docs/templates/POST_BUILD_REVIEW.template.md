# POST_BUILD_REVIEW.md — Lightweight Assessment & Change Router

> **Usage:** Copy this template after isolated `@verifier` and `browser-subagent` passes finish a build. Batch your feedback by scope, then route each section to the right Antigravity surface/agent instead of dumping everything into one chat thread.

* **Feature / Build:** `<feature-name or branch>`
* **Linked Spec / Plan:** `SPEC.md` / `implementation_plan.md`
* **Artifact Check:** `@verifier` `[PASS | CHANGES REQUESTED]` | `browser-subagent` `[PASS | CHANGES REQUESTED]`

---

## 1. UI & Visual Annotations (No Contract Change)
*Route to: isolated `browser-subagent` + `.agent/skills/ui-polish/SKILL.md` (in Antigravity 2.0 or AI Studio Visual Annotation)*

| State / Viewport | Screenshot / Ref | Callout (Spacing, Alignment, Hierarchy, WCAG, Motion) | Status |
| :--- | :--- | :--- | :--- |
| `<e.g., Desktop / Default>` | `<screenshot-1.png>` | `<e.g., Align primary CTA with table header; fix 4.5:1 contrast on muted badge>` | `[ ]` |
| `<e.g., Mobile / Empty>` | `<screenshot-2.png>` | `<e.g., Horizontal overflow on filter pills; add empty-state recovery button>` | `[ ]` |

---

## 2. Single-Module / Logic Fixes (No Contract Change)
*Route to: Antigravity CLI (`agy`) for fast single-file edits, or Antigravity IDE for line-by-line diffs & debugging*

* **`src/modules/<domain>/`** — `<Exact bug, @verifier failure line, or edge case>`
  * **Verify:** `<e.g., pnpm typecheck && pnpm test -- <domain>>`
* **`src/modules/<domain>/`** — `<Exact fix needed>`
  * **Verify:** `<scoped verification command>`

> **Two-Strike Rule:** If a fix fails the same build, lint, or test check twice, **STOP** and move it to Section 3 for `orchestrator-neon`.

---

## 3. Process, Flow, or Cross-Module Changes (Contract / Spec Impact)
*Route to: `orchestrator-neon` (Antigravity 2.0) -> Update `SPEC.md`, `implementation_plan.md`, and locked `index.ts` / DTOs first -> **Open a fresh thread** before running `/goal` or `/swarm`*

* **Change Description:** `<What flow, requirement, or shared contract needs to change?>`
* **Affected Contracts:** `<e.g., src/modules/orders/index.ts, packages/contracts/billing.ts>`
* **Impacted Modules:** `<e.g., orders, billing>`

---

## 4. Compound Knowledge (`/learn`)
*Route to: `.agent/skills/learn-and-compound/SKILL.md` right after the fix lands (do not bloat `AGENTS.md`)*

* **Recurring Friction / Root Cause:** `<What mistake or style issue do you never want to repeat?>`
* **Target Artifact:** `[ ] .agents/rules/<rule-name>.md` | `[ ] .agent/skills/<skill-name>/SKILL.md` | `[ ] docs/ARCHITECTURE.md (ADR)`

---

## 5. Final Sign-Off
- [ ] All UI callouts re-verified via isolated `browser-subagent`
- [ ] Targeted fixes pass scoped tests + isolated `@verifier` pass is green
- [ ] Any `/learn` rule or skill updates registered in `workflow.manifest.json`
