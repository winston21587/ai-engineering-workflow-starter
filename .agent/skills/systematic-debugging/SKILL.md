---
name: systematic-debugging
description: Use ONLY when diagnosing a failing test, runtime error, crash, or production bug (including Fast-Track bug fixes). Enforces reproduce -> isolate root cause -> minimal fix -> regression test before hitting the Two-Strike Stop Rule. Do NOT use for writing new feature test suites from scratch (use testing-and-tdd instead).
---

# Skill: Systematic Debugging (Root-Cause & Regression Fix)

## When to Trigger
* Diagnosing a bug, failing test, build error, runtime exception, or Fast-Track fix (`<= 2 files`, no contract change).

## Step-by-Step Procedure
1. **Reproduce Deterministically First:** Capture the exact failing command, error message, and minimal input that triggers the bug. Never edit code based on a guess before confirming reproduction.
2. **Check Prior Regressions:** Read `.agents/rules/learned-invariants.md` to see if this module already has a documented gotcha.
3. **Isolate Root Cause Across Boundaries:** Trace inputs and state across Hexagonal layers (`api/` -> `application/` -> `domain/` -> `infrastructure/`) to separate the surface symptom from the true root cause.
4. **Lock a Failing Regression Test:** Add or narrow a scoped test that fails because of the bug, proving the reproduction is deterministic.
5. **Apply Minimal Scoped Fix & Verify:**
   * Change only the lines required to fix the root cause (apply `.agent/skills/vibesec/SKILL.md` if touching routes, auth, or queries).
   * Run the scoped test + typecheck + `node scripts/check-boundaries.mjs`.
   * **Two-Strike Stop Rule:** If the fix fails twice on the same issue, **STOP** and escalate with: (1) **Invalid Assumption** (1 sentence), (2) **Diagnostic Check** (1 question or A/B choice), and (3) exact command output.
6. **Compound Knowledge (`/learn`):** If the bug was non-obvious or likely to recur, append a 3-line entry to `.agents/rules/learned-invariants.md`.
