# AGENTS.md — Master Entrypoint & Workspace Constitution

> **AI MODEL BOOT DIRECTIVE (Google Antigravity / Gemini)**
> Treat this repository as an **executable modular workflow** built on top of Antigravity's native commands (`/grill-me`, `/plan`, `/goal`, `/swarm`, `/browser`, `/learn`, `/compact`) and built-in subagents (`self`, `research`, `browser`, `image-generator`).
> 1. Adopt all non-negotiable rules in this file (`AGENTS.md`) for the entire session.
> 2. Load `WORKFLOW.md` to pick **Fast-Track Mode** (`<= 2` `src/` files, no contract change) or the **Full 6-Phase Loop**.
> 3. Use **progressive disclosure** (`workflow.manifest.json` + YAML frontmatter): load *only* the custom rule, skill, or persona needed for the active task.
> 4. For Full-Loop work, never write production code before `SPEC.md` or `implementation_plan.md` is approved.

---

## 1. Project Stack & Commands (Customize Per Repo)
*Auto-populated by `scripts/install-workflow.mjs`, or run `.agent/skills/stack-selector/SKILL.md` using `docs/TECH_STACK_MATRIX.md`.*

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
2. **Barrel Import Rule (Mechanically Enforced):** Cross-module imports may **ONLY** target `src/modules/<other>/index.ts`. Never deep-import internals or query another module's DB tables (`node scripts/check-boundaries.mjs`).
3. **Pure Domain Layer (Mechanically Enforced):** `domain/` must have zero third-party packages or outer-layer imports (`application/`, `infrastructure/`, `api/`).
4. **Independent `src/shared/` (Mechanically Enforced):** `src/shared/` must never import from `src/modules/`.
5. **Transactional Outbox, Idempotency & Tracing:** Mutating endpoints and async consumers must enforce `idempotency_key`, persist state + outbox events in the same transaction, and propagate `correlation_id`.

---

## 3. Native Antigravity Workflow Conventions
1. **Fast-Track vs. Full Loop:** Small bug fixes (`<= 2` `src/` files, zero `index.ts`/contract changes) skip `SPEC.md` and `/plan`—use `systematic-debugging` + `vibesec` + scoped tests + `node scripts/check-boundaries.mjs` (tag PRs `[fast-track]`). All other work runs native `/grill-me` (`SPEC.md` via `docs/templates/SPEC.template.md`) and `/plan` (`implementation_plan.md` via `docs/templates/IMPLEMENTATION_PLAN.template.md`, locking `index.ts` contracts first).
2. **Parallel `/swarm` Rules:** Never assign overlapping write scopes. Give every worker the 5-line brief in `docs/templates/SWARM_BRIEF.template.md` (**Objective**, **Owned Files**, **Read-Only Context**, **Stop Rule**, **Verification Command**).
3. **Two-Strike Stop Rule:** If a build, lint, or test check fails twice on the same issue, **STOP** and escalate with: (1) **Invalid Assumption** (1 sentence), (2) **Diagnostic Check** (1 question or A/B choice), and (3) exact command output.
4. **Isolated Subagent Verification (`@verifier` Gate):** Workers never self-approve. Delegate `.agents/agents/verifier.md` and `.agents/agents/security-auditor.md` via isolated `self` subagents, and visual UI checks via the built-in `browser` subagent, so logs/screenshots never pollute main context.
5. **Compounding `/learn` Target:** Append project regressions/gotchas to `.agents/rules/learned-invariants.md` (graduate to a standalone skill only after 3+ occurrences).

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
* **Scoped Verification:** Run targeted module tests and typechecks during iteration; reserve full suites for isolated `@verifier`.
* **Lean Context & Fresh Threads:** Keep `AGENTS.md` concise, start a fresh thread between `/plan` and `/goal` or `/swarm`, and use `/compact` when sessions grow long.
