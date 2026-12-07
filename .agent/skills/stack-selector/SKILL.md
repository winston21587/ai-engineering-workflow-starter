---
name: stack-selector
description: Use when starting a new project with an undecided tech stack. Reads docs/TECH_STACK_MATRIX.md to recommend the optimal stack, monorepo structure, and scaling phase, then populates AGENTS.md Section 1.
---

# Skill: Stack Selector

## When to Trigger
* User is starting a greenfield project or asks which stack/architecture fits their application (POS, SaaS, Portfolio, Real-Time, AI App, Mobile).

## Step-by-Step Procedure
1. **Read `docs/TECH_STACK_MATRIX.md`:** Match the user's application type and constraints (offline needs, real-time sync, SEO, mobile, AI streaming) against the matrix.
2. **Apply Default Decision Rules:**
   * Default to **PostgreSQL** unless a specialized store is justified (e.g., local SQLite/RxDB for offline-first POS, `pgvector` for AI).
   * Default to a **Modular Monolith + Hexagonal Core** (Phase 1) before microservices.
   * Default to a **strongly typed monorepo** (`pnpm` + Turborepo or OpenAPI/Protobuf codegen) so Neon + `/swarm` enforces contracts at compile time.
   * Favor boring, well-documented core tooling (auth, queues, billing).
3. **Present Recommendation:** Propose the primary stack, briefly explain trade-offs, and identify the starting Scaling Phase (1–4).
4. **Update `AGENTS.md`:** Once the user confirms, populate **Section 1 (Project Stack & Commands)** in `AGENTS.md`.
