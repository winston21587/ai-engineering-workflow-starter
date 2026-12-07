# AGENTS.md — Master Entrypoint & Workspace Constitution

> **AI MODEL BOOT DIRECTIVE (READ THIS FIRST)**
> Treat this repository as an **executable modular workflow**, not passive documentation.
> 1. Adopt all non-negotiable rules in this file (`AGENTS.md`) for the entire session.
> 2. Load `WORKFLOW.md` to choose **Fast-Track Mode** (bug fix / `<= 2 files` / no contract change) or the **Full 6-Phase Loop** (new features / cross-module / contract changes).
> 3. Use **progressive disclosure** (`workflow.manifest.json` + YAML frontmatter): load *only* the Agent Persona, Scoped Rule, or `SKILL.md` required for the current task.
> 4. For Full-Loop work, never write production code before `SPEC.md` or `implementation_plan.md` is approved.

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
* **Boundary Check:** `node scripts/check-boundaries.mjs`
* **Lint / Format:** `<e.g., pnpm lint>`
* **Build:** `<e.g., pnpm build>`

---

## 2. Core Architectural Guardrails (Stateful Apps & Modular Monoliths)
*Applies to stateful backend/SaaS/POS apps. Static sites, scripts, and simple single-table CRUD may skip Outbox/Hexagonal ceremony per `docs/TECH_STACK_MATRIX.md`.*
1. **Domain-First Layout:** Organize business logic in `src/modules/<domain>/` split into `domain/`, `application/`, `infrastructure/`, `api/`, and `index.ts`.
2. **Barrel Import Rule (Mechanically Enforced):** Modules may **ONLY** import from another module's `index.ts`. Never deep-import internals or query another module's DB tables (`node scripts/check-boundaries.mjs`).
3. **Pure Domain Layer (Mechanically Enforced):** `domain/` must have zero imports from web frameworks, ORMs, or third-party SDKs.
4. **Transactional Outbox & Idempotency:** Mutating endpoints and async consumers must enforce `idempotency_key`; persist state mutations and outgoing domain events in the same transaction.
5. **Observability:** Propagate `correlation_id` across API handlers, structured logs, domain events, and background jobs.

---

## 3. Orchestration, Fast-Track & Verification Protocol
1. **Fast-Track vs. Full Loop:** Small bug fixes (`<= 2 files`, no contract/schema change) skip `SPEC.md` and `/plan`—fix directly with `vibesec`, scoped tests, and `node scripts/check-boundaries.mjs` (tag PRs `[fast-track]`). All other work requires approved `SPEC.md` and `implementation_plan.md`.
2. **Strict File Ownership:** Never assign two parallel workers overlapping write scopes.
3. **Mandatory 5-Line Worker Brief:** Specify **Objective**, **Owned Files (Write Scope)**, **Read-Only Context**, **Stop Rule**, and **Verification Command**.
4. **Two-Strike Stop Rule:** If a build, lint, or test check fails twice on the same issue, **STOP** and escalate with: (1) **Invalid Assumption** (1 sentence), (2) **Diagnostic Check** (1 question or A/B choice), and (3) exact command output.
5. **Isolated Subagent Offloading (`@verifier` Gate):** Workers never self-approve. Delegate `verifier`, `browser-subagent`, and `security-auditor` as **isolated subagents** (or separate clean sessions in tools without subagents) so test logs, screenshots, and audit outputs do not pollute main context.

---

## 4. Security Checklist (Non-Negotiable)
* **Zero Hardcoded Secrets:** Never hardcode keys, tokens, or credentials in code, tests, or logs; load from validated env vars and document placeholders in `.env.example`.
* **Validate Every Boundary:** Validate all external inputs (HTTP, webhooks, queues, CLI) with strict schemas (Zod / Pydantic) before reaching `application/`.
* **Server-Side Auth & Tenant Isolation:** Derive `user_id`, `org_id`, and roles solely from verified server-side session/token state; enforce RBAC and tenant isolation server-side.
* **Safe Data Access & Commands:** Use parameterized queries/ORM bindings only; never concatenate untrusted input into SQL, HTML, or shell commands.
* **Workspace & MCP Hygiene:** Never run untrusted scripts or add unvetted third-party skills/MCP servers without `.agent/skills/skill-vault-vetting/SKILL.md` and explicit user approval.

---

## 5. `agy-fast-io` Hygiene Rules
* **Targeted Reads Only:** Never scan `node_modules/`, `.git/`, `dist/`, `build/`, or lockfiles. Read only the exact files or line ranges needed.
* **Scoped Verification:** Run targeted module tests and typechecks during iteration; reserve full suites for the isolated `@verifier` pass.
* **Lean Context & Fresh Threads:** Keep `AGENTS.md` concise; load `.agents/` and `.agent/skills/` on demand, and open a fresh thread between planning and execution.
