---
name: agy-fast-optimization
description: Applies agy-fast and agy-fast-io latency and quota optimization tricks (targeted file reads, batched searches, scoped verification, fresh thread handoffs, and Two-Strike circuit breaking).
---

# Skill: `agy-fast` & `agy-fast-io` Optimization

## When to Trigger
* During large repo exploration, iterative debugging, multi-file refactors, or `/swarm` execution to minimize latency and token/quota consumption.

## Optimization Playbook
1. **Batch & Scope Reads:** Identify exact target files via narrow search patterns first, then batch targeted file reads (specific line ranges when files exceed ~300 lines). Never scan `node_modules/`, `.git/`, `dist/`, or lockfiles.
2. **Keep Diffs Minimal & Scoped:** Edit only the lines needed for the task; avoid reformatting unrelated files that bloat diffs and slow `@verifier`.
3. **Scoped Verification During Iteration:** Run single-module tests and targeted typechecks while iterating; run the full suite once at the final `@verifier` gate.
4. **Fresh Threads Between Lifecycle Phases:** Once `SPEC.md` and `implementation_plan.md` are approved, transition to a clean conversation thread so execution carries zero planning chatter.
5. **Enforce the Two-Strike Circuit Breaker:** Stop retrying after 2 consecutive identical test/build failures and escalate cleanly to `orchestrator-neon` rather than burning quota in a loop.
6. **Pull Live Context via MCP:** Use MCP integrations for live DB schemas, logs, or designs instead of manual copy-pasting.
