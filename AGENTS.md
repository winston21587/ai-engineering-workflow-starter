# AGENTS.md — Master Entrypoint & Workspace Constitution

> **AI MODEL BOOT DIRECTIVE (READ THIS FIRST)**
> Treat this repository as an **executable modular workflow**, not passive documentation.
> 1. Adopt all non-negotiable rules in this file (`AGENTS.md`) for the entire session.
> 2. Load `WORKFLOW.md` to route the user's request to the active phase.
> 3. Use **progressive disclosure** (`workflow.manifest.json` + YAML frontmatter indexing): load *only* the specific Agent Persona, Scoped Rule, or `SKILL.md` required for the current task.
> 4. Never write production code before `SPEC.md` or `implementation_plan.md` is approved (start with `.agent/skills/grill-me/SKILL.md` if ambiguous).

---

## 1. Project Stack & Commands (Customize Per Repo)
*Fill in per project, or run `.agent/skills/stack-selector/SKILL.md` using `docs/TECH_STACK_MATRIX.md`.*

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

## 2. Core Architectural Guardrails (Modular Monolith + Hexagonal Core)
1. **Domain-First Layout:** Organize business logic in `src/modules/<domain>/` split into `domain/`, `application/`, `infrastructure/`, `api/`, and `index.ts`.
2. **Barrel Import Rule:** Modules may **ONLY** import from another module's `index.ts` public contract. Never deep-import internal folders or query another module's database tables directly.
3. **Pure Domain Layer:** `domain/` must have zero imports from web frameworks, ORMs, or third-party SDKs.
4. **Transactional Outbox & Idempotency:** Mutating endpoints and async consumers must enforce `idempotency_key`; persist state mutations and outgoing domain events in the same transaction.
5. **Observability:** Propagate `correlation_id` across API handlers, structured logs, domain events, and background jobs.

---

## 3. Neon Orchestrator + `/swarm` Execution Protocol
1. **Spec & Plan First:** Require approved `SPEC.md` (`/grill-me`) and `implementation_plan.md` (`/plan`) with locked contracts before coding.
2. **Strict File Ownership:** Never assign two `/swarm` workers overlapping write scopes.
3. **Mandatory 5-Line Worker Brief:** Specify **Objective**, **Owned Files (Write Scope)**, **Read-Only Context**, **Stop Rule**, and **Verification Command**.
4. **Two-Strike Stop Rule:** If a build, lint, or test check fails twice on the same issue, **STOP** and escalate to the Orchestrator.
5. **Isolated Subagent Offloading (`@verifier` Gate):** Execution workers never self-approve. Always delegate `verifier`, `browser-subagent`, and `security-auditor` as **isolated subagents**—never run them inline in the main Orchestrator thread—so test logs, screenshots, and audit outputs do not pollute main context.

---

## 4. Security Checklist (Non-Negotiable)
* **Zero Hardcoded Secrets:** Never hardcode keys, tokens, or credentials in code, tests, or logs; load exclusively from validated environment variables and document placeholders in `.env.example`.
* **Validate Every Boundary:** Validate all external inputs (HTTP, webhooks, queues, CLI) with strict schemas (Zod / Pydantic) before reaching `application/`.
* **Server-Side Auth & Tenant Isolation:** Derive `user_id`, `org_id`, and roles solely from verified server-side session/token state; enforce RBAC and tenant isolation server-side.
* **Safe Data Access & Commands:** Use parameterized queries/ORM bindings only; never concatenate untrusted input into SQL, HTML, or shell commands.
* **Workspace & MCP Hygiene:** Never run untrusted scripts or add unvetted third-party skills/MCP servers without `.agent/skills/skill-vault-vetting/SKILL.md` and explicit user approval.

---

## 5. `agy-fast-io` Hygiene Rules
* **Targeted Reads Only:** Never scan `node_modules/`, `.git/`, `dist/`, `build/`, or lockfiles. Read only the exact files or line ranges needed.
* **Scoped Verification:** Run targeted module tests and typechecks during iteration; reserve full suites for the isolated `@verifier` pass.
* **Lean Context & Fresh Threads:** Keep `AGENTS.md` concise; load `.agents/` and `.agent/skills/` on demand, and open a fresh thread between `/plan` and `/goal` or `/swarm`.
