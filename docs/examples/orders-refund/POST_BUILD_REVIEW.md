# POST_BUILD_REVIEW.md — Illustrative Example: Idempotent Order Refund

> **Illustrative Format Sample:** Hand-written example showing how to fill out `POST_BUILD_REVIEW.template.md` (no application code or screenshot binaries are shipped in this template repo).

* **Feature / Build:** `feat/orders-refund`
* **Linked Spec / Plan:** `docs/examples/orders-refund/SPEC.md` / `implementation_plan.md`
* **Artifact Check:** `@verifier` `[PASS]` | `browser` subagent `[CHANGES REQUESTED]`

---

## 1. UI & Visual Annotations (No Contract Change)
*Route to: built-in `browser` subagent (`/browser`) + `.agent/skills/ui-polish/SKILL.md`*

| State / Viewport | Screenshot / Ref | Callout (Spacing, Alignment, Hierarchy, WCAG, Motion) | Status |
| :--- | :--- | :--- | :--- |
| `Desktop / Modal` | `refund-modal-desktop.png` | Amount input lacked `tabular-nums`; confirm button needed loading spinner while submitting | `[x]` |
| `Mobile / Error` | `refund-error-375px.png` | Inline validation message wrapped onto close icon; added 12px gap | `[x]` |

---

## 2. Single-Module / Logic Fixes (No Contract Change)
*Route to: CLI / IDE single-module edit*

* **`src/modules/orders/api/refund-route.ts`** — Map PostgreSQL unique-violation `23505` on `(org_id, idempotency_key)` to `200 OK` returning the existing refund instead of `500`.
  * **Verify:** `pnpm test -- orders/refund-route.test.ts`

---

## 3. Process, Flow, or Cross-Module Changes (Contract / Spec Impact)
*None — no contract changes required.*

---

## 4. Compound Knowledge (`/learn`)
* **Recurring Friction / Root Cause:** Fastify error handler returned `500` on PostgreSQL `23505` race conditions when two identical idempotency keys arrived simultaneously.
* **Target Artifact:** `[x] .agents/rules/learned-invariants.md`

---

## 5. Final Sign-Off
- [x] All UI callouts re-verified via built-in `browser` subagent
- [x] Targeted fixes pass scoped tests + isolated `@verifier` pass is green (`node scripts/check-boundaries.mjs` 0 violations)
- [x] `/learn` invariant appended to `.agents/rules/learned-invariants.md`
