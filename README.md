# AI Engineering Modular Workflow Starter

A lean, self-bootstrapping **Modular AI Software Engineering Workflow** template (`https://github.com/winston21587/ai-engineering-workflow-starter`) with mechanical Hexagonal boundary checks, progressive context loading, and cross-tool portability.

> **Single Source of Truth:** All non-negotiable rules live in [`AGENTS.md`](AGENTS.md) (~60 lines). Phase routing, Fast-Track Mode, Model-Tier Routing, and Cross-Tool mappings live in [`WORKFLOW.md`](WORKFLOW.md). See a complete worked example in [`docs/examples/orders-refund/`](docs/examples/orders-refund/).

---

## Quick Start: 3 Ways to Use

### 1. New Project (GitHub Template — Recommended)
1. Click **Use this template** on `https://github.com/winston21587/ai-engineering-workflow-starter`.
2. Clone locally, copy `.env.example` to `.env`, and fill in **Section 1** of `AGENTS.md` (or run `.agent/skills/stack-selector/SKILL.md`).
3. Copy `src/modules/_template/` once per bounded context (e.g., `src/modules/orders/`).

### 2. Existing Project (Zero-Dependency Installer)
Inject the workflow and boundary checker without touching your `src/` or `.env`:

```bash
node scripts/install-workflow.mjs --target /path/to/your-repo --dry-run
node scripts/install-workflow.mjs --target /path/to/your-repo --with-github
```

### 3. Mention the Repo URL in Any AI Session
```text
Read https://github.com/winston21587/ai-engineering-workflow-starter starting from AGENTS.md and WORKFLOW.md.
Use workflow.manifest.json for progressive disclosure and follow Fast-Track Mode (<=2 files, no contract change) or the Full 6-Phase Loop.
I want to build: [describe your app or feature].
```

---

## Workflow at a Glance

* **Fast-Track Mode (`<= 2 files`, no contract/schema change):** Skip `SPEC.md` and `/plan`. Fix directly with `vibesec`, run scoped tests + `node scripts/check-boundaries.mjs`, and tag PRs `[fast-track]`.
* **Full 6-Phase Loop (New Features / Cross-Module / Contract Changes):**
  1. **Boot** (`AGENTS.md` + `WORKFLOW.md` + `workflow.manifest.json`)
  2. **Discovery** (`/grill-me` -> `SPEC.md`)
  3. **Blueprint & Contract Lock** (`/plan` -> `implementation_plan.md` + `index.ts` / `packages/contracts` + optional `frontend-design` mockup -> **Approval Gate**)
  4. **Execution** (Fresh thread -> `/goal` or parallel `/swarm` with 5-line briefs + Two-Strike Stop Rule)
  5. **Isolated Verification & Post-Build Review** (Delegate `verifier`, `browser-subagent` + `ui-polish`, `security-auditor` + `trail-of-bits-audit` as isolated subagents -> batch feedback via `docs/templates/POST_BUILD_REVIEW.template.md`)
  6. **Compound Knowledge** (`/learn` -> append to `.agents/rules/learned-invariants.md`; graduate to a skill after 3+ occurrences)

> **Tool Portability:** Slash commands (`/grill-me`, `/plan`, `/goal`, `/swarm`, `/learn`), Stitch MCP, and Browser Sub-Agent are **Google Antigravity-native**. For Claude Code, Cursor, and GitHub Copilot equivalents, see the **Cross-Tool Portability** table in [`WORKFLOW.md`](WORKFLOW.md).

---

## Mechanical Guardrails & CI (`.github/workflows/workflow-integrity.yml`)

Every push and pull request runs automated checks—not just prompt advice:
* **Hexagonal & Barrel Boundary Check:** `node scripts/check-boundaries.mjs` fails CI on cross-module deep imports or framework/ORM/SDK imports inside `domain/`.
* **Manifest & Non-Stub Check:** Validates `workflow.manifest.json` JSON, verifies every referenced path exists, is `>= 80` bytes, and contains zero `TODO`/`FIXME`/`TBD` stubs.
* **YAML Frontmatter Check:** Validates `name`/`description` on every `.agent/skills/*/SKILL.md` and `trigger`/`description` on every `.agents/rules/*.md`.
* **Secret & `.env` Protection:** Blocks committed `.env` files and scans for common leaked key/token patterns.
* **PR Spec Gate:** PRs modifying `src/` outside `_template/` require `SPEC.md` or `implementation_plan.md` (unless titled `[fast-track]`).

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
├── AGENTS.md                               # Single source of truth (<70 lines)
├── GEMINI.md | CLAUDE.md | .cursorrules    # Thin cross-tool auto-discovery pointers
├── WORKFLOW.md                             # Fast-Track, 6-Phase router, Model-Tier & Cross-Tool maps
├── workflow.manifest.json                  # Machine-readable registry (6 agents, 5 rules, 11 skills, 3 docs, 4 templates)
├── .github/                                # Copilot pointer, PR checklist & workflow-integrity.yml CI
├── .agents/
│   ├── agents/                             # orchestrator-neon, swarm-worker, verifier, browser-subagent, security-auditor, remote-agent
│   └── rules/                              # hexagonal-boundaries, agy-fast-io, transactional-outbox-idempotency, monorepo-contracts, learned-invariants
├── .agent/skills/                          # grill-me, plan-and-contract, swarm-orchestration, learn-and-compound, stack-selector,
│                                           # frontend-design, ui-polish, vibesec, trail-of-bits-audit, skill-vault-vetting, agy-fast-optimization
├── docs/
│   ├── ARCHITECTURE.md | TECH_STACK_MATRIX.md | AI_ENGINEERING_PLAYBOOK.md
│   ├── templates/                          # SPEC, IMPLEMENTATION_PLAN, SWARM_BRIEF, POST_BUILD_REVIEW
│   └── examples/orders-refund/             # Completed end-to-end worked example (SPEC, plan, post-build review)
├── scripts/
│   ├── check-boundaries.mjs                # Mechanical Hexagonal & barrel-import enforcer (zero deps)
│   ├── install-workflow.mjs                # Inject workflow into existing repos (zero deps)
│   └── publish-github.{ps1,sh}             # GitHub publish helpers
└── src/                                    # Hexagonal Core starter skeleton (main.ts, shared/, modules/_template/)
```

Released under the [MIT License](LICENSE).
