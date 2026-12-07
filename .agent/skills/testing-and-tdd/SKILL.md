---
name: testing-and-tdd
description: Use ONLY when authoring unit, integration, contract, or E2E test suites for new features or refactors (TDD red-green-refactor). Covers pure domain/ unit tests, API boundary/schema tests, idempotency/outbox tests, and E2E critical paths. Do NOT use for diagnosing existing bugs or crashes (use systematic-debugging instead).
---

# Skill: Testing & TDD (Hexagonal Test Pyramid)

## When to Trigger
* Writing tests for a new feature, locking contract tests during Phase 4 execution, or improving coverage on a module.

## Step-by-Step Procedure
1. **Map Tests to Hexagonal Layers:**
   * **`domain/` (Pure Unit Tests — Fastest, Highest Volume):** Test business rules, state transitions, and edge cases with zero DB, HTTP, or third-party SDK mocks.
   * **`application/` (Use-Case Tests):** Use in-memory repository/outbox fakes to verify orchestration, tenant isolation, RBAC checks, `idempotency_key` deduplication, and emitted domain events.
   * **`api/` (Boundary & Contract Tests):** Test strict schema validation (`400`), auth/RBAC denials (`401`/`403`), `correlation_id` propagation, and exported `index.ts` DTO shapes.
   * **E2E (Critical Paths Only):** Cover a small set of high-value end-to-end user flows using resilient role/label selectors (no brittle CSS paths).
2. **Red-Green-Refactor Discipline:**
   * Write a failing test tied directly to an acceptance criterion in `SPEC.md`.
   * Run the scoped test command to confirm it fails for the expected reason.
   * Implement the minimal production code to pass, then refactor cleanly.
3. **Anti-Flake Rules:**
   * Zero arbitrary `sleep()` timers; assert observable state/events instead.
   * Never mock the unit under test or assert private implementation details.
   * Isolate test data per test case so parallel runs never collide.
4. **Scoped Iteration, Isolated Full Verification:** Run single-module tests during iteration (`agy-fast-io`); delegate the full suite to isolated `.agents/agents/verifier.md`.
