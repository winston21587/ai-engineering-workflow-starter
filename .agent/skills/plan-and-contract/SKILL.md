---
name: plan-and-contract
description: Use after SPEC.md is agreed upon (/plan). Maps bounded contexts, locks DTOs and index.ts public contracts, partitions non-overlapping file ownership, and writes implementation_plan.md for user approval.
---

# Skill: `/plan` — Architecture Blueprint & Contract Locking

## When to Trigger
* User invokes `/plan`, approves `SPEC.md`, or requests an implementation blueprint before coding.

## Step-by-Step Procedure
1. **Load Architectural Context:** Read `SPEC.md`, `docs/ARCHITECTURE.md`, and `.agents/rules/hexagonal-boundaries.md`.
2. **Map Bounded Contexts:** Break the work into clean domain modules (`src/modules/<domain>/`) or monorepo packages (`apps/*`, `packages/*`).
3. **Define Public Contracts First:** Specify exact TypeScript/Python/Go interfaces, DTO validation schemas (Zod/Pydantic), DB schema migrations, and domain events in `index.ts` or `packages/contracts/`.
4. **Partition for Parallel Safety:** Map every file to create or modify into a non-overlapping dependency graph so `/swarm` workers never share write scopes.
5. **Write `implementation_plan.md`:** Populate `docs/templates/IMPLEMENTATION_PLAN.template.md` with:
   * Locked contracts
   * Exact file change manifest
   * Scoped verification commands
   * Security and UI verification criteria
6. **Hard Approval Gate:** Present `implementation_plan.md` to the user and **STOP**. Do not write production code until the user explicitly approves or leaves inline edits.
7. **Fresh Thread Recommendation:** Once approved, recommend opening a fresh thread pointing to `SPEC.md` and `implementation_plan.md` before running `/goal` or `/swarm`.
