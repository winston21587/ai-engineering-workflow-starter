# 5-Line `/swarm` Worker Brief

* **Objective:** <Single concrete deliverable for this worker>
* **Owned Files (Write Scope):** <Exact files or module directory this worker may create/edit; ZERO overlap with other workers>
* **Read-Only Context:** <SPEC.md, locked `index.ts` contracts, shared DTO schemas>
* **Stop Rule:** Two-Strike Rule — if build, typecheck, or test fails twice on the same issue, STOP immediately and escalate to `orchestrator-neon` with: (1) **Invalid Assumption** (1 sentence), (2) **Diagnostic Check** (1 question or A/B choice), and (3) exact failing command output.
* **Verification Command:** <Exact scoped command, e.g., `pnpm typecheck && pnpm test -- orders`>
