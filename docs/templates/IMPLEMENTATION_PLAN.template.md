# implementation_plan.md — Approved Execution Blueprint

> **Status:** `[DRAFT | APPROVED]` — Do not write production code until status is `APPROVED`.

## 1. Summary of Changes
<Brief overview tied back to SPEC.md>

## 2. Locked Contracts (Create/Verify First)
* `packages/contracts/...` or `src/modules/<name>/index.ts`

## 3. File Change Manifest & Swarm Partitioning

| Worker / Track | Owned Files (Write Scope) | Read-Only Context | Verification Command |
| :--- | :--- | :--- | :--- |
| Worker A (`<module_a>`) | `src/modules/<module_a>/**` | `SPEC.md`, `index.ts` contracts | `pnpm test -- <module_a>` |
| Worker B (`<module_b>`) | `src/modules/<module_b>/**` | `SPEC.md`, `index.ts` contracts | `pnpm test -- <module_b>` |

## 4. Verification Plan (`@verifier`)
* [ ] Typecheck passes (`tsc --noEmit` / `mypy` / `go vet`)
* [ ] All scoped & full unit/integration tests pass
* [ ] Barrel import & pure domain rules verified
* [ ] Security checklist verified (`vibesec` / `trail-of-bits-audit`)
* [ ] UI Vibe Check screenshots verified (built-in `browser` subagent)
