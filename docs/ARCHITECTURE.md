# System Architecture Blueprint (Modular Monolith + Hexagonal Core)

## 1. Core Architectural Philosophy
Start with a **Modular Monolith with Event-Driven Boundaries** and a **Hexagonal (Clean) Core** inside each module. This provides single-codebase deployment speed while enforcing strict module isolation -- allowing parallel development with **Gemini 4 Neon Orchestrator + `/swarm`** without merge conflicts.

```text
[ Client / Web / Mobile ]
          |
          v
[ API Gateway / Edge Layer ]  --> Auth, Rate Limiting, Request Validation
          |
          v
+---------------------------------------------------------+
|                  Application Core (Monolith)            |
|                                                         |
|  +-------------------+         +-------------------+    |
|  |   Module A        |         |   Module B        |    |
|  |  +-------------+  |         |  +-------------+  |    |
|  |  | Domain Core |  |         |  | Domain Core |  |    |
|  |  +------+------+  |         |  +------+------+  |    |
|  |  +------v------+  |         |  +------v------+  |    |
|  |  |  Adapters   |  |         |  |  Adapters   |  |    |
|  |  +------+------+  |         |  +------+------+  |    |
|  +---------+---------+         +---------+---------+    |
|            |                             |              |
|            +------> [ In-Process / Outbox Event Bus ]   |
+----------------------------+----------------------------+
                             |
        +--------------------+--------------------+
        v                    v                    v
[ Primary Database ]   [ Redis Cache ]   [ Async Workers ]
 (Schema-per-Module)   (Idempotency)    (Emails, Webhooks)
```

---

## 2. Directory Structure (Domain-First)
Organize directories by **business domain (bounded context)** rather than technical layers:

```text
src/
|-- shared/                  # Cross-cutting primitives (Logger, BaseErrors, EventBus interface)
|-- modules/
|   |-- <module_a>/          # Bounded Context 1 (Owned by Swarm Worker A)
|   |   |-- domain/          # Pure business rules & entities (Zero framework/DB imports)
|   |   |-- application/     # Use cases / commands / queries
|   |   |-- infrastructure/  # DB repositories, external API clients
|   |   |-- api/             # HTTP routes, controllers, DTO validation schemas
|   |   `-- index.ts         # Public Contract: ONLY file other modules may import
|   |
|   `-- <module_b>/          # Bounded Context 2 (Owned by Swarm Worker B)
|       |-- domain/
|       |-- application/
|       |-- infrastructure/
|       |-- api/
|       `-- index.ts         # Public Contract
`-- main.ts                  # Composition root (wires dependencies & starts server)
```

---

## 3. Non-Negotiable Engineering Principles
* **Strict Module Encapsulation (`index.ts` Barrel Rule):** Module A never imports internal files or queries database tables owned by Module B. Cross-module communication happens strictly via exported interfaces in `index.ts` or domain events. Mechanically enforced by `node scripts/check-boundaries.mjs`.
* **Dependency Inversion (Hexagonal Core):** `domain/` has zero imports from databases, HTTP frameworks, or third-party SDKs. Infrastructure adapters implement domain interfaces so unit tests run fast and deterministically.
* **Transactional Outbox Pattern:** Write entity mutations and domain event records in the **same database transaction**. A background relay publishes events reliably to prevent dropped messages on crash.
* **Idempotency at Boundaries:** Every mutating API endpoint and async consumer accepts an `idempotency_key` (enforced via Redis or a unique DB constraint) so retries never duplicate side effects.
* **Built-In Observability:** Attach a `correlation_id` at the API gateway and propagate it across module calls, logs, and async jobs for end-to-end tracing.

---

## 4. Neon Orchestrator + `/swarm` Execution Protocol

| System Architecture Concept | Application in Your Neon + `/swarm` Workflow |
| :--- | :--- |
| **Bounded Contexts (DDD)** | Split `/swarm` tasks along clean module or file boundaries. Assign a single owner per file. |
| **API Contracts & Interfaces** | Lock schemas, types, and `index.ts` signatures in Neon Orchestrator *before* fanning out workers. |
| **CQRS / Blackboard Pattern** | Use the `/swarm` shared board (`SPEC.md` / `implementation_plan.md`) as the single source of truth. |
| **Circuit Breakers & Stop Rules** | Enforce the **Two-Strike Rule**: halt and escalate to the Orchestrator if a check fails twice. |
| **Independent Verification (Zero Trust)** | Never let execution workers self-approve. Pin a dedicated isolated `@verifier` pass to validate tests and criteria. |

### Execution Steps
1. **Plan First (Orchestrator Mode):** Inspect the repo, define bounded contexts, lock DTOs/types, and finalize `index.ts` contracts before fanning out.
2. **Partition by Dependency Graph:** Only invoke `/swarm` when tasks have **zero overlapping file writes** (e.g., Worker A owns `src/modules/orders/**`, Worker B owns `src/modules/billing/**`).
3. **5-Line Worker Brief Template:**
   * **Objective:** Single, concrete deliverable.
   * **Owned Files (Write Scope):** Exact directory or file paths this worker may edit.
   * **Read-Only Context:** Contracts, schemas, or reference files.
   * **Stop Rule (Two-Strike Rule):** Halt and escalate to the Neon planner if build/test fails twice.
   * **Verification Command:** Exact command to validate output (e.g., `pnpm test -- orders`).
4. **Zero-Trust Verification:** Delegate an isolated `@verifier` subagent with read/test permissions to validate acceptance criteria and run tests.

---

## 5. 4-Phase Scaling Roadmap

| Phase | Architecture Stage | When to Upgrade |
| :--- | :--- | :--- |
| **Phase 1** | Modular Monolith + Single DB (schema-per-module) | MVP through early production |
| **Phase 2** | Add Redis Cache + Transactional Outbox + Async Workers | Heavy background jobs, webhooks, or retry reliability needed |
| **Phase 3** | Read Replicas + Dedicated Event Broker (Kafka/NATS/SQS) | Read bottlenecks or high-throughput event fan-out |
| **Phase 4** | Extract Hot Module into Standalone Microservice | Independent scaling, team autonomy, or isolated runtime requirements |

---

## 6. Recommended Foundational References
* **System Design Primer (`donnemartin/system-design-primer`):** Asynchronism, caching, sharding, and microservices mental models.
* **Designing Data-Intensive Applications (Martin Kleppmann):** Replication, partitioning, and distributed transactions (explains why concurrent writes conflict).
* **The Twelve-Factor App (`12factor.net`):** Stateless processes, strict config separation, and explicit dependencies -- mirroring how each `/swarm` worker should operate.
