# AI Engineering Modular Workflow Starter

A lean, self-bootstrapping **Modular AI Software Engineering Workflow** template (`https://github.com/winston21587/ai-engineering-workflow-starter`) with **1-command setup**, mechanical Hexagonal boundary checks, progressive context loading, and cross-tool portability.

> **Single Source of Truth:** Core rules live in [`AGENTS.md`](AGENTS.md) (~60 lines). Phase routing, Fast-Track Mode, Model-Tier Routing, and Claude/Cursor/Copilot equivalents live in [`WORKFLOW.md`](WORKFLOW.md). See a completed worked example in [`docs/examples/orders-refund/`](docs/examples/orders-refund/).

---

## 1-Command Setup (New or Existing Project)

No manual copying, no cloning required, zero npm dependencies.

### Add to an **Existing** Project (Auto-Detects Your Stack!)
Run inside your existing repo root:

```bash
npx --yes github:winston21587/ai-engineering-workflow-starter --target .
```

**What this does automatically:**
* Copies `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `.cursorrules`, `WORKFLOW.md`, `workflow.manifest.json`, `.agents/`, `.agent/skills/`, `docs/templates/`, `scripts/check-boundaries.mjs`, and `.github/` (pass `--no-github` to skip `.github/`).
* **Auto-fills `AGENTS.md` Section 1** by detecting your stack & scripts from `package.json` (`pnpm`/`yarn`/`npm`/`bun`, Next.js/Vite/React/Astro, Fastify/Express/NestJS/Hono, Prisma/Drizzle), `pyproject.toml`, or `go.mod`.
* Never touches your existing `src/`, `.env`, or overwrites existing files (unless `--force`).
* Optional: add `--modules orders,billing` to scaffold bounded-context modules, or `--dry-run` to preview first.

### Start a **Brand-New** Project
**Option A — 1-Command CLI (Fastest):**
```bash
npx --yes github:winston21587/ai-engineering-workflow-starter --new ./my-app --modules orders,billing
cd my-app
```
Creates `./my-app` with the full workflow, `src/` Hexagonal skeleton, `.env` (from `.env.example`), and `src/modules/{orders,billing}/` ready to go.

**Option B — GitHub Template:**
1. Click **Use this template** on `https://github.com/winston21587/ai-engineering-workflow-starter`.
2. Clone and run `cp .env.example .env` (PowerShell: `Copy-Item .env.example .env`).

**Option C — No Local Copy (Prompt-Only):**
```text
Read https://github.com/winston21587/ai-engineering-workflow-starter starting from AGENTS.md and WORKFLOW.md.
Use workflow.manifest.json for progressive disclosure and follow Fast-Track Mode (<=2 files, no contract change) or the Full 6-Phase Loop.
I want to build: [describe your app or feature].
```

---

## Day-to-Day Workflow (What to Do After Setup)

Open your project in **Google Antigravity** (or Claude Code / Cursor). The AI auto-discovers `AGENTS.md`, `.agents/`, and `.agent/skills/` automatically—you never install agents or skills manually.

### Small Bug Fix (`<= 2 files`, no contract/schema change) — Fast-Track Mode
```text
Fast-track fix: [describe bug]. Follow AGENTS.md (systematic-debugging + vibesec + scoped test + boundary check).
```
Verify locally: `node scripts/check-boundaries.mjs` *(tag PR title `[fast-track]`)*.

### New Feature or Multi-Module Build — Full 6-Phase Loop
1. **Pick Stack (Greenfield Only):** If `AGENTS.md` Section 1 still has placeholders, ask the AI to run `.agent/skills/stack-selector/SKILL.md`.
2. **Discover & Spec:** Type `/grill-me` (1 question at a time) -> AI writes `SPEC.md`.
3. **Plan & Lock Contracts:** Type `/plan` -> AI locks `src/modules/<domain>/index.ts` contracts and writes `implementation_plan.md` -> **review and approve before coding**. *(For new UI, ask for `.agent/skills/frontend-design/SKILL.md` during `/plan`.)*
4. **Execute (Open a Fresh Thread!):** Reference `SPEC.md` and `implementation_plan.md`, then type `/goal` (single-track) or `/swarm` (parallel zero-overlap modules).
5. **Verify (Isolated Subagents):** Delegate `@verifier` (plus `browser-subagent` + `ui-polish` if UI changed, or `security-auditor` for auth/billing) as isolated subagents and run `node scripts/check-boundaries.mjs`.
6. **Review & Learn:** Batch follow-ups via `docs/templates/POST_BUILD_REVIEW.template.md`; save recurring gotchas with `/learn` (appends to `.agents/rules/learned-invariants.md`).

> **Using Claude Code, Cursor, or Copilot?** Slash commands (`/grill-me`, `/plan`, `/goal`, `/swarm`, `/learn`) are Antigravity-native. See the **Cross-Tool Portability** table in [`WORKFLOW.md`](WORKFLOW.md) for exact equivalents.

---

## Mechanical Guardrails & CI (`.github/workflows/workflow-integrity.yml`)

Every push and PR automatically enforces:
* **Automated Script Tests (`npm test`):** Zero-dependency `node:test` suite covering single-line, multi-line, re-export, side-effect, dynamic `import()`, `require()`, `src/shared/` isolation, and installer auto-detection.
* **Hexagonal, Shared & Barrel Boundaries:** `node scripts/check-boundaries.mjs` fails CI on cross-module deep imports, `src/shared/` -> `src/modules/` leaks, or external/outer-layer imports inside `domain/`.
* **Manifest, UTF-8 & Non-Stub Check:** Validates `workflow.manifest.json`, confirms every referenced file exists, is valid UTF-8 (no NUL bytes), is `>= 80` bytes, and has zero `TODO`/`FIXME`/`TBD` stubs.
* **YAML Frontmatter & Secret Checks:** Validates frontmatter on all 13 skills and 5 rules, blocks committed `.env` files, and scans for leaked key/token patterns.
* **Strict PR Spec & Fast-Track Gate:** PRs modifying `src/` (outside `_template/`) must add/update `SPEC.md` or `implementation_plan.md` in the **same PR** (and not be `DRAFT`). PRs titled `[fast-track]` are mechanically checked for **`<= 2` `src/` files and zero contract (`index.ts`) changes**.

---

## Publish & Enable as a GitHub Template (`winston21587`)

```bash
git init -b main
git add .
git commit -m "chore: initial modular AI engineering workflow starter"
gh repo create winston21587/ai-engineering-workflow-starter --public --source=. --remote=origin --push
```

> Helpers: `./scripts/publish-github.sh` (macOS/Linux) or `.\scripts\publish-github.ps1` (Windows).
> Then enable **Template repository** at `https://github.com/winston21587/ai-engineering-workflow-starter/settings`.

---

## Directory Map

```text
ai-engineering-workflow-starter/
├── AGENTS.md                               # Single source of truth (<65 lines)
├── GEMINI.md | CLAUDE.md | .cursorrules    # Thin cross-tool auto-discovery pointers
├── WORKFLOW.md                             # Fast-Track, 6-Phase router, Model-Tier & Cross-Tool maps
├── workflow.manifest.json                  # Machine-readable registry (6 agents, 5 rules, 13 skills, 3 docs, 4 templates)
├── package.json                            # Zero-dependency npx bin entrypoint (init-ai-workflow)
├── .github/                                # Copilot pointer, PR checklist & workflow-integrity.yml CI
├── .agents/
│   ├── agents/                             # orchestrator-neon, swarm-worker, verifier, browser-subagent, security-auditor, remote-agent
│   └── rules/                              # hexagonal-boundaries, agy-fast-io, transactional-outbox-idempotency, monorepo-contracts, learned-invariants
├── .agent/skills/                          # grill-me, plan-and-contract, swarm-orchestration, learn-and-compound, stack-selector,
│                                           # frontend-design, ui-polish, vibesec, trail-of-bits-audit, skill-vault-vetting,
│                                           # agy-fast-optimization, systematic-debugging, testing-and-tdd
├── docs/
│   ├── ARCHITECTURE.md | TECH_STACK_MATRIX.md | AI_ENGINEERING_PLAYBOOK.md
│   ├── templates/                          # SPEC, IMPLEMENTATION_PLAN, SWARM_BRIEF, POST_BUILD_REVIEW
│   └── examples/orders-refund/             # Completed end-to-end worked example (SPEC, plan, post-build review)
├── scripts/
│   ├── install-workflow.mjs                # 1-command installer (--target existing | --new project | --modules)
│   ├── check-boundaries.mjs                # Mechanical Hexagonal, shared & barrel-import enforcer (zero deps)
│   ├── test-scripts.mjs                    # Automated node:test suite (`npm test`, zero deps)
│   └── publish-github.{ps1,sh}             # GitHub publish helpers
└── src/                                    # Hexagonal Core starter skeleton (main.ts, shared/, modules/_template/)
```

Released under the [MIT License](LICENSE).
