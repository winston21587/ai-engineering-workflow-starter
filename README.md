# AI Engineering Modular Workflow Starter

A lean, self-bootstrapping **Modular AI Software Engineering Workflow Repository** built as a reusable GitHub Template for **Gemini 4 Neon Orchestrator + `/swarm`**, **Google Antigravity**, and any repo-aware AI coding agent (Claude Code, Cursor, GitHub Copilot).

When you reference this repository URL (or create a project from this template), the AI automatically:
1. Reads `AGENTS.md` (lean single source of truth for workspace invariants and security) and `WORKFLOW.md` first.
2. Uses native YAML frontmatter indexing and `workflow.manifest.json` (`agy-fast-io` progressive disclosure) to load **only** the specific **Agent Personas**, **Scoped Rules**, and **Agent Skills** required for your active task—preventing context bloat and skill trigger collisions.
3. Delegates `verifier`, `browser-subagent`, and `security-auditor` as **isolated subagents** so test logs, screenshots, and audit reports never pollute the main Orchestrator thread.

---

## How to Use This Repo

### 1. Initialize, Push to GitHub, and Enable **Template repository**

Run the following commands from the repository root:

```bash
cd ai-engineering-workflow-starter
git init -b main
git add .
git commit -m "chore: initial modular AI engineering workflow starter"
gh repo create ai-engineering-workflow-starter --public --source=. --remote=origin --push
```

> **Tip:** You can also use the bundled publish helpers: `./scripts/publish-github.sh` (macOS/Linux) or `.\scripts\publish-github.ps1` (Windows PowerShell).

Next, open your repository on GitHub -> **Settings** -> **General** -> check **Template repository**. Every new project can now be bootstrapped in one click via **Use this template**.

### 2. Copy-Paste Prompt Template (Mentioning the GitHub URL)

Drop this prompt into any future Gemini, Google Antigravity, or repo-aware AI session to activate the full modular workflow automatically:

```text
Read https://github.com/<your-username>/ai-engineering-workflow-starter starting from AGENTS.md and WORKFLOW.md.
Use workflow.manifest.json for progressive disclosure (agy-fast-io) and strictly follow the 6-phase modular workflow.
Do not write production code before SPEC.md and implementation_plan.md are approved.
I want to build: [describe your app or feature here].
```

To invoke a specific isolated subagent directly on an existing codebase:

```text
Read https://github.com/<your-username>/ai-engineering-workflow-starter starting from AGENTS.md.
Delegate .agents/agents/security-auditor.md as an isolated subagent and run trail-of-bits-audit against my current PR.
```

### 3. Customize Section 1 of `AGENTS.md` for a New Project

When starting a repository from this template:
1. Open `AGENTS.md` and replace the placeholders in **Section 1: Project Stack & Commands** — or ask the AI to run `.agent/skills/stack-selector/SKILL.md` using `docs/TECH_STACK_MATRIX.md`.
2. Copy `.env.example` to `.env` locally (never commit `.env`).
3. Duplicate `src/modules/_template/` once per bounded context (e.g., `src/modules/orders/`, `src/modules/billing/`).
4. Start discovery with `/grill-me` -> `SPEC.md`, then `/plan` -> `implementation_plan.md`. After isolated verification finishes, use `docs/templates/POST_BUILD_REVIEW.template.md` to batch and route follow-up feedback.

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
│   └── rules/                                      # 4 Scoped Rules (YAML frontmatter triggers; security lives in AGENTS.md)
│       ├── hexagonal-boundaries.md                 # glob: src/modules/**/*
│       ├── agy-fast-io.md                          # model_decision
│       ├── transactional-outbox-idempotency.md     # model_decision
│       └── monorepo-contracts.md                   # glob: packages/contracts/**/*, src/modules/*/index.ts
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
* **Automated CI Integrity (`.github/workflows/workflow-integrity.yml`):** Validates on every push and pull request that `workflow.manifest.json` is valid JSON, every referenced path exists on disk, and no `.env` secret files are tracked in git.
* **Zero-Trust Pull Request Gate (`.github/PULL_REQUEST_TEMPLATE.md`):** Enforces linked `SPEC.md` / `implementation_plan.md` approval, Hexagonal boundary isolation, transactional outbox & idempotency checks, security verification, isolated `@verifier` sign-off, and Browser Sub-Agent UI Vibe Checks.
* **License:** Released under the [MIT License](LICENSE).
