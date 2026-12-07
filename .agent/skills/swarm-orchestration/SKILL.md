---
name: swarm-orchestration
description: Use when executing an approved implementation_plan.md across parallel /swarm workers. Enforces non-overlapping file ownership, mandatory 5-line worker briefs, Two-Strike Stop Rule, and @verifier handoff.
---

# Skill: `/swarm` — Parallel Multi-Agent Orchestration

## When to Trigger
* `implementation_plan.md` is approved and contains independent tasks with zero overlapping file writes.

## Step-by-Step Procedure
1. **Verify Contracts Are Locked:** Confirm shared types, schemas, and `index.ts` interfaces exist before spawning workers. If not, write and commit contracts first in single-agent Orchestrator mode.
2. **Validate Zero Write Overlap:** Double-check that no two workers will edit the same file or shared helper simultaneously. If two tasks touch the same file, run them sequentially instead of in parallel.
3. **Draft 5-Line Worker Briefs:** Using `docs/templates/SWARM_BRIEF.template.md`, give every worker:
   * **Objective**
   * **Owned Files (Write Scope)**
   * **Read-Only Context**
   * **Stop Rule** (Two-Strike Rule)
   * **Verification Command**
4. **Monitor & Handle Two-Strike Escalations:** If any worker fails its build, typecheck, or test command twice on the same issue, halt that worker immediately, inspect the shared board/contracts, fix the root cause in Orchestrator mode, and re-issue a clean brief.
5. **Trigger `@verifier` Gate:** Once all workers complete, invoke `.agents/agents/verifier.md` to run full verification, architectural boundary checks, and security/UI checks.
