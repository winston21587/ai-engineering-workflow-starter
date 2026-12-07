# AI Engineering Modular Workflow Starter

A lean, self-bootstrapping **Modular AI Software Engineering Workflow Repository** built as a reusable GitHub Template for **Gemini 4 Neon Orchestrator + `/swarm`**, **Google Antigravity**, and any repo-aware AI coding agent (Claude Code, Cursor, GitHub Copilot).

**Repository URL:** `https://github.com/winston21587/ai-engineering-workflow-starter`

When you reference this repository URL (or create a project from this template), the AI automatically:
1. Reads `AGENTS.md` (single source of truth for workspace invariants and security) and `WORKFLOW.md` first.
2. Uses native YAML frontmatter indexing and `workflow.manifest.json` (`agy-fast-io` progressive disclosure) to load **only** the specific **Agent Personas**, **Scoped Rules**, and **Agent Skills** required for your active task—preventing context bloat and skill trigger collisions.
3. Delegates `verifier`, `browser-subagent`, and `security-auditor` as **isolated subagents** so bulky test logs, screenshots, and audit reports never pollute the main Orchestrator thread.

---

## Quick Start: 3 Ways to Use This Workflow

### Option A: Bootstrap a New Project (GitHub Template)
1. Open `https://github.com/winston21587/ai-engineering-workflow-starter` and click **Use this template** -> **Create a new repository**.
2. Clone your new repo locally and copy `.env.example` to `.env` (never commit `.env`).
3. Open the repo in Google Antigravity, Cursor, or Claude Code and populate **Section 1** of `AGENTS.md` (or ask the agent to run `stack-selector` with `docs/TECH_STACK_MATRIX.md`).
4. Duplicate `src/modules/_template/` once per bounded context (e.g., `src/modules/orders/`, `src/modules/billing/`).

### Option B: Install Into an Existing Repository (Zero-Dependency Script)
Clone this starter once, then inject the workflow entrypoints, agents, rules, skills, and templates into any existing project without touching your `src/` or `.env`:

```bash
# Preview what will be copied (safe dry run)
node scripts/install-workflow.mjs --target /path/to/your-existing-repo --dry-run

# Install workflow files (add --with-github to also copy PR template, Copilot rules & CI)
node scripts/install-workflow.mjs --target /path/to/your-existing-repo --with-github
```

### Option C: Activate by Mentioning the Repo URL in Any AI Session
Drop one of these copy-paste prompts into Gemini, Antigravity, or any repo-aware coding agent:

**Start a New App or Feature (Full 6-Phase Loop):**
```text
Read https://github.com/winston21587/ai-engineering-workflow-starter starting from AGENTS.md and WORKFLOW.md.
Use workflow.manifest.json for progressive disclosure (agy-fast-io) and strictly follow the 6-phase modular workflow.
Do not write production code before SPEC.md and implementation_plan.md are approved.
I want to build: [describe your app or feature here].
```

**Audit & Polish an Existing UI (Isolated Visual Verification):**
```text
Read https://github.com/winston21587/ai-engineering-workflow-starter starting from AGENTS.md.
Delegate .agents/agents/browser-subagent.md as an isolated subagent with .agent/skills/ui-polish/SKILL.md to review my UI and capture screenshots.
```

**Run a Pre-Release Security Audit (Isolated Security Subagent):**
```text
Read https://github.com/winston21587/ai-engineering-workflow-starter starting from AGENTS.md.
Delegate .agents/agents/security-auditor.md as an isolated subagent and run .agent/skills/trail-of-bits-audit/SKILL.md against my current PR.
```

---

## How to Run the 6-Phase Workflow (Step-by-Step)

Follow this lifecycle on every project or non-trivial feature to keep AI output fast, deterministic, and low-bug:

### Phase 1: Boot & Stack Setup
* On first contact, the AI reads `AGENTS.md` + `WORKFLOW.md` + `workflow.manifest.json` and announces which Phase, Agent, Rules, and Skills are active.
* For a **greenfield project**, run `.agent/skills/stack-selector/SKILL.md` (`docs/TECH_STACK_MATRIX.md`) to choose your stack and fill in **Section 1 of `AGENTS.md`** (app type, stack, and exact `typecheck` / `test` / `lint` / `build` commands).

### Phase 2: Discovery (`/grill-me` -> `SPEC.md`)
* Start with `/grill-me` before writing any plan or code.
* The `orchestrator-neon` agent inspects existing code first, then interviews you **one question at a time** with `(Recommended)` defaults until requirements, roles, edge cases, and non-goals are locked.
* **Output:** `SPEC.md` (based on `docs/templates/SPEC.template.md`).

### Phase 3: Blueprint & Contract Lock (`/plan` -> `implementation_plan.md`)
* Once `SPEC.md` is confirmed, run `/plan`.
* The Orchestrator maps bounded contexts (`src/modules/<domain>/`), locks shared DTOs and `index.ts` public contracts, and partitions file ownership with **zero write overlap**.
* **If building greenfield UI:** Activate `.agent/skills/frontend-design/SKILL.md` (with Stitch MCP scoped strictly to this phase) to lock your visual thesis, color/WCAG tokens, and mockup before scaffolding components.
* **Hard Gate:** Review `implementation_plan.md`, leave inline edits, and approve it before any production code is written.

### Phase 4: Execution (Fresh Thread -> `/goal` or `/swarm`)
* **Context Hygiene:** Open a **fresh conversation thread** referencing your approved `SPEC.md` and `implementation_plan.md` so execution starts with zero planning chatter.
* **Pick the right execution mode:**
  * Use **`/goal`** for single-track, sequential, or tightly coupled tasks.
  * Use **`/swarm`** when `implementation_plan.md` has independent modules with **zero overlapping file writes**. Every worker receives a mandatory 5-line brief (`docs/templates/SWARM_BRIEF.template.md`).
  * Use **`remote-agent`** for long-running refactors or migrations in an isolated cloud VM.
* **Guardrails active during execution:**
  * `vibesec` runs inline on routes, queries, and handlers.
  * **Two-Strike Stop Rule:** If a build, lint, or test check fails twice on the same issue, workers **STOP** and escalate to `orchestrator-neon` instead of burning quota in a retry loop.

### Phase 5: Zero-Trust Verification & Post-Build Review (Isolated Subagents)
* Execution workers **never self-approve**. Always delegate verification as **isolated subagents** (never inline in the main Orchestrator thread):
  * **`@verifier` (`.agents/agents/verifier.md`):** Runs typechecks, scoped + full tests, Hexagonal barrel-import checks, and `SPEC.md` acceptance checks.
  * **`browser-subagent` + `ui-polish`:** Launches the app, tests desktop/mobile/empty/error states, captures screenshots, and polishes spacing, hierarchy, and springs/motion.
  * **`security-auditor` + `trail-of-bits-audit`:** Runs pre-release threat modeling, IDOR/tenant isolation checks, and static analysis on auth, billing, or webhook code.
* **Batching Follow-Up Fixes (`POST_BUILD_REVIEW.md`):**
  * Copy `docs/templates/POST_BUILD_REVIEW.template.md` after verification completes instead of dumping mixed feedback into one chat thread:
    1. **UI & visual annotations (no contract change)** -> route to isolated `browser-subagent` + `ui-polish`.
    2. **Single-module logic fixes (no contract change)** -> route to Antigravity CLI (`agy`) or IDE with a scoped verify command.
    3. **Flow or cross-module contract changes** -> route back to `orchestrator-neon` to update `SPEC.md` / `implementation_plan.md` / `index.ts`, then open a fresh thread.

### Phase 6: Compound Knowledge (`/learn`)
* Whenever you fix a tricky bug, framework quirk, or repeated review comment, run `/learn` (`.agent/skills/learn-and-compound/SKILL.md`).
* Append one-off regressions and gotchas to `.agents/rules/learned-invariants.md` (only graduate to a standalone `.agent/skills/<name>/SKILL.md` after 3+ occurrences), and register any new rules/skills in `workflow.manifest.json` and `WORKFLOW.md`—never bloat `AGENTS.md`.

---

## Workflow Cheat Sheet

| What You Want to Do | Command / Artifact | Active Agent / Skill |
| :--- | :--- | :--- |
| Pick a stack for a new app | `AGENTS.md` Section 1 | `orchestrator-neon` + `stack-selector` |
| Clarify requirements | `/grill-me` -> `SPEC.md` | `orchestrator-neon` + `grill-me` |
| Lock architecture & contracts | `/plan` -> `implementation_plan.md` | `orchestrator-neon` + `plan-and-contract` |
| Design greenfield UI / landing page | Mockup-before-code | `orchestrator-neon` + `frontend-design` (Stitch MCP scoped here) |
| Build sequentially | Fresh thread -> `/goal` | `swarm-worker` + `vibesec` + `agy-fast-optimization` |
| Build modules in parallel | Fresh thread -> `/swarm` | `orchestrator-neon` + `swarm-worker` + `swarm-orchestration` |
| Verify code & architecture | Isolated subagent | `verifier` (`@verifier`) |
| Test & polish existing UI / motion | Isolated subagent | `browser-subagent` + `ui-polish` |
| Batch & route post-build feedback | `POST_BUILD_REVIEW.md` | `docs/templates/POST_BUILD_REVIEW.template.md` |
| Pre-release security / IDOR audit | Isolated subagent | `security-auditor` + `trail-of-bits-audit` |
| Vet a 3rd-party skill or MCP server | Before installing | `security-auditor` + `skill-vault-vetting` |
| Save a recurring lesson | `/learn` | `learn-and-compound` |

---

## Publish & Enable as a GitHub Template (`winston21587`)

Run the following commands from the repository root:

```bash
cd ai-engineering-workflow-starter
git init -b main
git add .
git commit -m "chore: initial modular AI engineering workflow starter"
gh repo create winston21587/ai-engineering-workflow-starter --public --source=. --remote=origin --push
```

> **Tip:** You can also run `./scripts/publish-github.sh` (macOS/Linux) or `.\scripts\publish-github.ps1` (Windows PowerShell).

Then open `https://github.com/winston21587/ai-engineering-workflow-starter/settings` -> **General** -> check **Template repository**.

---

## Complete Directory Map

```text
ai-engineering-workflow-starter/
├── AGENTS.md                                       # Lean workspace constitution & security single source of truth (<120 lines)
├── GEMINI.md                                       # Strict 2-line Gemini / Antigravity auto-discovery pointer
├── CLAUDE.md                                       # Claude Code auto-discovery pointer
├── .cursorrules                                    # Cursor auto-discovery pointer
├── WORKFLOW.md                                     # 6-phase modular execution router & intent table
├── workflow.manifest.json                          # Machine-readable registry (agents, rules, skills, docs, templates)
├── README.md                                       # Human & AI quick-start guide
├── .gitignore                                      # Secret, dependency, build artifact & local DB exclusions
├── .env.example                                    # Safe environment variable template (no real secrets)
├── .editorconfig                                   # Cross-editor formatting defaults
├── .gitattributes                                  # Consistent line-ending normalization
├── LICENSE                                         # MIT License
│
├── .github/
│   ├── copilot-instructions.md                     # GitHub Copilot auto-discovery pointer
│   ├── PULL_REQUEST_TEMPLATE.md                    # Zero-trust @verifier, Hexagonal, security & UI PR gate
│   └── workflows/
│       └── workflow-integrity.yml                  # CI: validates manifest JSON, file paths & no .env commits
│
├── docs/
│   ├── ARCHITECTURE.md                             # Modular Monolith + Hexagonal Core blueprint & scaling roadmap
│   ├── TECH_STACK_MATRIX.md                        # Application-to-stack matrix & monorepo rationale
│   ├── AI_ENGINEERING_PLAYBOOK.md                  # Antigravity slash commands, Vibe Design, security & quotas
│   └── templates/
│       ├── SPEC.template.md                        # Template for /grill-me discovery output (SPEC.md)
│       ├── IMPLEMENTATION_PLAN.template.md         # Template for /plan execution blueprint
│       ├── SWARM_BRIEF.template.md                 # Mandatory 5-line /swarm worker brief template
│       └── POST_BUILD_REVIEW.template.md           # Lightweight post-build assessment & change router
│
├── .agents/
│   ├── agents/                                     # 6 Specialized AI Agent Personas
│   │   ├── orchestrator-neon.md                    # System architect, planner, contract locker & escalation lead
│   │   ├── swarm-worker.md                         # Parallel stateless worker (strict non-overlapping write scope)
│   │   ├── verifier.md                             # Isolated subagent: @verifier zero-trust QA & architecture gate
│   │   ├── browser-subagent.md                     # Isolated subagent: visual UI "Vibe Check" & screenshot review
│   │   ├── security-auditor.md                     # Isolated subagent: two-layer (workspace + app) security review
│   │   └── remote-agent.md                         # Long-running async execution agent in isolated cloud VMs
│   │
│   └── rules/                                      # 5 Scoped Rules (YAML frontmatter triggers; security lives in AGENTS.md)
│       ├── hexagonal-boundaries.md                 # glob: src/modules/**/*
│       ├── agy-fast-io.md                          # model_decision
│       ├── transactional-outbox-idempotency.md     # model_decision
│       ├── monorepo-contracts.md                   # glob: packages/contracts/**/*, src/modules/*/index.ts
│       └── learned-invariants.md                   # model_decision: append-only project regression log (/learn)
│
├── .agent/
│   └── skills/                                     # 11 On-Demand Agent Skills (zero trigger overlap)
│       ├── grill-me/SKILL.md                       # Workflow: /grill-me interrogation -> SPEC.md
│       ├── plan-and-contract/SKILL.md              # Workflow: /plan -> implementation_plan.md & locked contracts
│       ├── swarm-orchestration/SKILL.md            # Workflow: /swarm parallel orchestration & 5-line briefs
│       ├── learn-and-compound/SKILL.md             # Workflow: /learn -> distill lessons into rules/skills
│       ├── stack-selector/SKILL.md                 # Architecture: match app type to stack & scaling phase
│       ├── frontend-design/SKILL.md                # UI (Greenfield): visual thesis, Stitch MCP, typography, tokens & WCAG
│       ├── ui-polish/SKILL.md                      # UI (Existing): visual refinement audit, micro-interactions & springs
│       ├── trail-of-bits-audit/SKILL.md            # Security (Pre-release): threat modeling, IDOR & static analysis
│       ├── vibesec/SKILL.md                        # Security (Inline): execution-time route/query/handler guardrails
│       ├── skill-vault-vetting/SKILL.md            # Security (Layer 1): audit third-party skills & MCP servers
│       └── agy-fast-optimization/SKILL.md          # Performance: low-latency I/O, scoped tests & quota savings
│
├── scripts/
│   ├── install-workflow.mjs                        # Zero-dependency installer to inject workflow into existing repos
│   ├── publish-github.ps1                          # Windows PowerShell helper to init & push with gh CLI
│   └── publish-github.sh                           # macOS/Linux bash helper to init & push with gh CLI
│
└── src/                                            # Hexagonal Core Starter Skeleton
    ├── main.ts                                     # Composition root bootstrap entrypoint
    ├── shared/
    │   ├── .gitkeep
    │   └── README.md                               # Guidelines for cross-cutting primitives only
    └── modules/
        └── _template/                              # Copy per bounded context
            ├── domain/.gitkeep                     # Pure business entities & rules (zero framework imports)
            ├── application/.gitkeep                # Use cases, commands & queries
            ├── infrastructure/.gitkeep             # DB repositories & external SDK adapters
            ├── api/.gitkeep                        # HTTP routes, controllers & DTO validation schemas
            └── index.ts                            # Sole public barrel contract for external imports
```

---

## Multi-Model Auto-Discovery & CI Guardrails

* **Cross-Model Entrypoints:** `AGENTS.md` (Master), `GEMINI.md` (Gemini / Antigravity), `CLAUDE.md` (Claude Code), `.cursorrules` (Cursor), and `.github/copilot-instructions.md` (GitHub Copilot).
* **Automated CI Integrity (`.github/workflows/workflow-integrity.yml`):** Validates on every push and pull request that `workflow.manifest.json` is valid JSON, every referenced path exists on disk, all skills/rules have valid YAML frontmatter, and no `.env` files or hardcoded secret patterns are committed.
* **Zero-Trust Pull Request Gate (`.github/PULL_REQUEST_TEMPLATE.md`):** Enforces linked `SPEC.md` / `implementation_plan.md` approval, Hexagonal boundary isolation, transactional outbox & idempotency checks, security verification, isolated `@verifier` sign-off, and Browser Sub-Agent UI Vibe Checks.
* **License:** Released under the [MIT License](LICENSE).
