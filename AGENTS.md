# AGENTS.md — Master Entrypoint & Workspace Constitution

> **AI MODEL BOOT DIRECTIVE (READ THIS FIRST)**
> If a user has pointed you to this repository (via GitHub URL, MCP, or local workspace), treat this repository as an **executable modular workflow**, not passive documentation.
>
> **Follow this exact boot sequence:**
> 1. **Adopt all Non-Negotiable Rules** in this file (`AGENTS.md`) for the entire session.
> 2. **Load `WORKFLOW.md`** to determine which lifecycle phase the user is in (`/grill-me`, `/plan`, `/goal`, `/swarm`, `@verifier`, or `/learn`).
> 3. **Route via `workflow.manifest.json` (Progressive Disclosure / `agy-fast-io`):** Do **NOT** read every skill and rule upfront. Use `workflow.manifest.json` and the **Modular Routing Table** (Section 6) to load *only* the specific Agent Persona, Scoped Rule, or `SKILL.md` required for the current task.
> 4. **Confirm & Execute:** If the user is starting a new project or feature without an approved `SPEC.md`, immediately initiate `.agent/skills/grill-me/SKILL.md` before writing production code.

---

## 1. Project Stack & Commands (Customize Per Repo)

*Fill this section in when cloning/templating for a new project, or run `.agent/skills/stack-selector/SKILL.md` using `docs/TECH_STACK_MATRIX.md`.*

* **Application Type:** `<e.g., B2B SaaS / Offline-First POS / AI App / Portfolio>`
* **Frontend:** `<e.g., Next.js + Tailwind CSS>`
* **Backend:** `<e.g., TypeScript (Fastify) / Python (FastAPI) / Go>`
* **Database / Cache:** `<e.g., PostgreSQL + Redis>`
* **Install:** `<e.g., pnpm install>`
* **Typecheck:** `<e.g., pnpm typecheck>`
* **Unit Test (Scoped):** `<e.g., pnpm test -- <module>>`
* **Lint / Format:** `<e.g., pnpm lint>`
* **Build:** `<e.g., pnpm build>`

---

## 2. Architectural Guardrails (Modular Monolith + Hexagonal Core)

1. **Domain-First Layout:** All business logic lives in `src/modules/<domain>/` split into `domain/`, `application/`, `infrastructure/`, `api/`, and `index.ts`.
2. **Barrel Import Rule:** Modules may **ONLY** import from another module's `index.ts` public contract. Never reach into another module's internal folders or query its database tables directly.
3. **Pure Domain Layer:** Files inside `domain/` must have zero imports from web frameworks, ORMs, or third-party SDKs.
4. **Transactional Outbox & Idempotency:** Mutating endpoints and async event consumers must be idempotent (`idempotency_key`). Persist state changes and outgoing events in the same transaction.
5. **Observability:** Propagate `correlation_id` across API handlers, logs, and background jobs.

---

## 3. Neon Orchestrator + `/swarm` Execution Protocol

1. **Spec & Plan First:** Never write production code before `SPEC.md` or `implementation_plan.md` is approved (use `/grill-me` + `/plan` for ambiguous features).
2. **Strict File Ownership:** Never assign two `/swarm` workers to write to the same file or shared utility simultaneously (zero overlapping writes).
3. **Mandatory 5-Line Worker Brief:** Every `/swarm` task must specify:
   * **Objective**
   * **Owned Files (Write Scope)**
   * **Read-Only Context**
   * **Stop Rule**
   * **Verification Command**
4. **Two-Strike Stop Rule:** If a build, lint, or test check fails twice on the same issue, **STOP** and escalate to the Orchestrator instead of retrying blindly.
5. **Independent Verification (Zero-Trust Gate):** Execution workers never self-approve. A dedicated `@verifier` pass must run typechecks, scoped tests, and acceptance criteria checks.

---

## 4. Non-Negotiable Security Checklist

* **No Secrets in Code or Logs:** Never hardcode API keys, tokens, or credentials; read exclusively from validated environment variables.
* **Validate Every Boundary:** Validate all external payloads (HTTP, webhooks, queue messages) with strict schemas (e.g., Zod / Pydantic) before passing to `application/`.
* **Server-Side Authorization:** Enforce authentication, RBAC, and tenant isolation on the server—never trust client-provided user or org IDs.
* **Safe Data Access:** Use parameterized queries/ORM bindings only; never construct SQL/shell commands via string concatenation.
* **Vetted Skills & MCP Hygiene:** Do not execute untrusted shell scripts or install unvetted external skills/MCP servers without running `.agent/skills/skill-vault-vetting/SKILL.md` and obtaining explicit user approval.

---

## 5. Latency & Quota Optimizations (`agy-fast-io` Habits)

* **Targeted Reads Only:** Never scan `node_modules/`, `.git/`, `dist/`, `build/`, or lockfiles. Read only the specific files or line ranges needed.
* **Scoped Verification:** Run targeted module tests and typechecks during iteration; run the full suite at final verification.
* **Context Hygiene:** Keep `AGENTS.md` concise; load specialized procedures from `.agent/skills/<name>/SKILL.md` and constraints from `.agents/rules/*.md` only when needed.
* **Fresh Threads:** Recommend starting a fresh conversation thread between planning and execution so `/goal` or `/swarm` runs against `SPEC.md` with minimal context bloat.

---

## 6. Modular Routing Table (Load On-Demand Only)

### Core Workflow & Blueprints
| Module | Path | When to Load |
| :--- | :--- | :--- |
| **Workflow Router** | `WORKFLOW.md` | **Always load second** — orchestrates the 6-phase modular loop. |
| **Machine Manifest** | `workflow.manifest.json` | Machine-readable index of all agents, rules, skills, docs, and triggers. |
| **System Architecture** | `docs/ARCHITECTURE.md` | Designing modules, bounded contexts, Hexagonal Core, or scaling. |
| **Tech Stack Matrix** | `docs/TECH_STACK_MATRIX.md` | Choosing a stack for a new app or configuring a monorepo. |
| **AI Engineering Playbook** | `docs/AI_ENGINEERING_PLAYBOOK.md` | Reference for Antigravity commands, Vibe Design, security, and quotas. |

### Agent Personas (`.agents/agents/`)
| Agent | Path | Role & Trigger |
| :--- | :--- | :--- |
| **Neon Orchestrator** | `.agents/agents/orchestrator-neon.md` | Planning, contract locking, dependency partitioning, escalations. |
| **Swarm Worker** | `.agents/agents/swarm-worker.md` | Parallel scoped code execution with strict file ownership. |
| **Independent Verifier (`@verifier`)** | `.agents/agents/verifier.md` | Zero-trust QA pass (typecheck, tests, architecture & security gates). |
| **Browser Sub-Agent** | `.agents/agents/browser-subagent.md` | Visual "Vibe Check", UI flow testing, screenshot/annotation review. |
| **Security Auditor** | `.agents/agents/security-auditor.md` | Layer 1 (Agent/Skill) + Layer 2 (App) security hardening reviews. |
| **Remote Agent** | `.agents/agents/remote-agent.md` | Long-running async refactors and PR creation in isolated cloud VMs. |

### Scoped Rules (`.agents/rules/`)
| Rule | Path | Trigger |
| :--- | :--- | :--- |
| **Hexagonal Boundaries** | `.agents/rules/hexagonal-boundaries.md` | `glob`: `src/modules/**/*` |
| **Security Non-Negotiables** | `.agents/rules/security-non-negotiables.md` | `always_on` / any code or tool install |
| **Fast I/O & Quota Hygiene** | `.agents/rules/agy-fast-io.md` | `model_decision`: file reads, search, testing |
| **Outbox & Idempotency** | `.agents/rules/transactional-outbox-idempotency.md` | `model_decision`: mutations, DB writes, events |
| **Monorepo Contracts** | `.agents/rules/monorepo-contracts.md` | `glob`: `packages/contracts/**/*`, `src/modules/*/index.ts` |

### Agent Skills (`.agent/skills/<name>/SKILL.md`)
| Category | Skill | Path | Trigger |
| :--- | :--- | :--- | :--- |
| **Workflow** | `grill-me` | `.agent/skills/grill-me/SKILL.md` | Starting an ambiguous feature/app; produces `SPEC.md` |
| **Workflow** | `plan-and-contract` | `.agent/skills/plan-and-contract/SKILL.md` | Locking interfaces, schemas & `implementation_plan.md` |
| **Workflow** | `swarm-orchestration` | `.agent/skills/swarm-orchestration/SKILL.md` | Fanning out parallel workers with 5-line briefs |
| **Workflow** | `learn-and-compound` | `.agent/skills/learn-and-compound/SKILL.md` | Capturing lessons learned into rules/skills (`/learn`) |
| **Architecture** | `stack-selector` | `.agent/skills/stack-selector/SKILL.md` | Selecting tech stack & architecture for a new project |
| **UI & Design** | `frontend-design` | `.agent/skills/frontend-design/SKILL.md` | New UI builds; mockup-before-code & visual thesis |
| **UI & Design** | `impeccable` | `.agent/skills/impeccable/SKILL.md` | Auditing & refining an existing UI for polish |
| **UI & Design** | `taste` | `.agent/skills/taste/SKILL.md` | High-craft landing pages, portfolios, typography |
| **UI & Design** | `uiux-designer` | `.agent/skills/uiux-designer/SKILL.md` | Color palettes, font pairings, WCAG accessibility |
| **UI & Design** | `design-engineering` | `.agent/skills/design-engineering/SKILL.md` | Fluid motion, springs, micro-interactions |
| **Security** | `trail-of-bits-audit` | `.agent/skills/trail-of-bits-audit/SKILL.md` | Deep security audit, threat modeling, static analysis |
| **Security** | `vibesec` | `.agent/skills/vibesec/SKILL.md` | Guardrails against AI-generated vulnerabilities |
| **Security** | `skill-vault-vetting` | `.agent/skills/skill-vault-vetting/SKILL.md` | Vetting third-party skills & MCP servers before use |
| **Performance** | `agy-fast-optimization` | `.agent/skills/agy-fast-optimization/SKILL.md` | Low-latency I/O, scoped verification, quota savings |
