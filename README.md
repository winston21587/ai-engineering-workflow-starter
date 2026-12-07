# AI Engineering Modular Workflow Starter

A lean, zero-duplication **Google Antigravity + Gemini** workflow starter (`https://github.com/winston21587/ai-engineering-workflow-starter`) with **1-command setup**, Hexagonal Core starter scaffolding, and mechanical CI boundary enforcement.

Built directly on Antigravity's **native slash commands** (`/grill-me`, `/plan`, `/goal`, `/swarm`, `/browser`, `/learn`, `/compact`) and **built-in subagents** (`self`, `research`, `browser`, `image-generator`)—only custom architecture, security, UI craft, testing, and adversarial verification modules are bundled.

> **Single Source of Truth:** [`AGENTS.md`](AGENTS.md) (~60 lines) holds all core rules. [`WORKFLOW.md`](WORKFLOW.md) maps native Antigravity commands to custom repo files. See [`docs/examples/orders-refund/`](docs/examples/orders-refund/) for an illustrative format sample.

---

## 1-Command Setup (New or Existing Project)

Zero npm dependencies, no cloning required.

### Add to an **Existing** Project (Auto-Detects Your Stack)
Run inside your existing repo root:

```bash
npx --yes github:winston21587/ai-engineering-workflow-starter --target .
```

* Copies `AGENTS.md`, `GEMINI.md`, `WORKFLOW.md`, `workflow.manifest.json`, `.agents/`, `.agent/skills/`, `docs/templates/`, `scripts/check-boundaries.mjs`, and `.github/` (pass `--no-github` to skip `.github/`).
* **Auto-fills `AGENTS.md` Section 1** from `package.json`, `pyproject.toml`, or `go.mod`.
* Never touches existing `src/`, `.env`, or overwrites existing files (unless `--force`).
* Optional: add `--modules orders,billing` to scaffold bounded-context modules, or `--dry-run` to preview first.

### Start a **Brand-New** Project
**Option A — 1-Command CLI (Fastest):**
```bash
npx --yes github:winston21587/ai-engineering-workflow-starter --new ./my-app --modules orders,billing
cd my-app
```
Creates `./my-app` with the workflow, `src/` Hexagonal skeleton, `.env` (from `.env.example`), and `src/modules/{orders,billing}/`.

**Option B — GitHub Template:**
Click **Use this template** on `https://github.com/winston21587/ai-engineering-workflow-starter`, clone, and copy `.env.example` to `.env`.

**Option C — Prompt-Only (No Local Copy):**
```text
Read https://github.com/winston21587/ai-engineering-workflow-starter starting from AGENTS.md and WORKFLOW.md.
Follow Fast-Track Mode (<=2 files, no contract change) or the Full 6-Phase Loop using native Antigravity commands.
I want to build: [describe your app or feature].
```

---

## Recommended Model & Thinking Effort (Maximize Token Quota)

Switch your Antigravity model/effort by phase instead of leaving High/XHigh on all day:

| Stage | Model Tier | Thinking Effort | Rule of Thumb |
| :--- | :--- | :--- | :--- |
| **Setup & Scaffolding** (CLI setup, `stack-selector`, copying modules) | Fast / Flash *(or Balanced)* | **Low–Medium** | Setup is mechanical—never burn High/XHigh here |
| **Fast-Track Bug Fixes** (`<= 2` files) | Balanced | **Medium** | Escalate to **High** only if you hit Strike 2 |
| **Discovery & Planning** (`/grill-me` -> `SPEC.md`, `/plan` -> contracts) | Reasoning / Pro | **High** *(XHigh for complex systems)* | Best ROI for heavy thinking—prevents rework |
| **Execution** (Fresh thread -> `/goal`, `/swarm`, UI polish, `browser`) | Balanced | **Medium** | Specs are already locked; keep threads fresh (`/compact`) |
| **Verification & Security** (Isolated `@verifier`, `security-auditor`) | Reasoning / Pro | **High** | Isolated subagents keep logs out of main context |
| **Recon & `/learn`** (`research` subagent, `learned-invariants.md`) | Fast / Flash | **Low–Medium** | Lightweight lookups and 3-line invariant logs |

---

## Day-to-Day Workflow (Native Antigravity Commands)

Open your repo in **Google Antigravity**. It auto-discovers `AGENTS.md`, `GEMINI.md`, `.agents/rules/`, and `.agent/skills/` automatically—no manual agent/skill install needed.

### Small Bug Fix (`<= 2` `src/` files, zero contract changes) — Fast-Track Mode
```text
Fast-track fix: [describe bug]. Use systematic-debugging + vibesec + scoped test + boundary check.
```
Verify locally: `node scripts/check-boundaries.mjs` *(tag PR title `[fast-track]`)*.

### New Feature or Multi-Module Build — Full 6-Phase Loop
1. **Pick Stack (Greenfield Only):** Ask Gemini to run `.agent/skills/stack-selector/SKILL.md` to fill `AGENTS.md` Section 1.
2. **Discover & Spec:** Run native **`/grill-me`** -> saves `SPEC.md` (`docs/templates/SPEC.template.md`).
3. **Plan & Lock Contracts:** Run native **`/plan`** -> locks `src/modules/<domain>/index.ts` and writes `implementation_plan.md` -> **approve before coding**. *(For new UI, pair with `frontend-design` + built-in `image-generator` or Stitch MCP.)*
4. **Execute (Fresh Thread or `/compact`):** Run native **`/goal`** (single-track) or **`/swarm`** (parallel zero-overlap workers using `docs/templates/SWARM_BRIEF.template.md`).
5. **Verify (Isolated Subagents Only):** Delegate `.agents/agents/verifier.md` (`@verifier`) and `.agents/agents/security-auditor.md` via isolated `self` subagents, plus the built-in **`browser`** subagent (`/browser` + `ui-polish`) for UI changes. Run `node scripts/check-boundaries.mjs`.
6. **Review & Compound:** Batch follow-ups via `docs/templates/POST_BUILD_REVIEW.template.md`. Run native **`/learn`** -> appends regressions to `.agents/rules/learned-invariants.md`.

---

## Mechanical Guardrails & CI (`.github/workflows/workflow-integrity.yml`)

* **Automated Script Tests (`npm test`):** Zero-dependency `node:test` suite testing single-line, multi-line, re-export, side-effect, dynamic `import()`, `require()`, `src/shared/` isolation, and installer auto-detection.
* **Hexagonal, Shared & Barrel Boundaries:** `node scripts/check-boundaries.mjs` fails CI on cross-module deep imports, `src/shared/` -> `src/modules/` leaks, or external/outer-layer imports inside `domain/`.
* **Manifest, UTF-8 & Non-Stub Check:** Validates `workflow.manifest.json`, confirms every referenced file exists, is valid UTF-8 (no NUL bytes), is `>= 80` bytes, and has zero `TODO`/`FIXME`/`TBD` stubs.
* **YAML Frontmatter & Secret Checks:** Validates frontmatter on all 8 skills and 5 rules, blocks committed `.env` files, and scans for leaked key/token patterns.
* **Strict PR Spec & Fast-Track Gate:** PRs modifying `src/` (outside `_template/`) must add/update `SPEC.md` or `implementation_plan.md` in the **same PR** (and not be `DRAFT`). PRs titled `[fast-track]` are mechanically checked for **`<= 2` `src/` files and zero contract (`index.ts`) changes**.

---

## Publish & Enable as a GitHub Template (`winston21587`)

```bash
git init -b main
git add .
git commit -m "chore: initial Antigravity modular AI engineering workflow starter"
gh repo create winston21587/ai-engineering-workflow-starter --public --source=. --remote=origin --push
```

> Helpers: `./scripts/publish-github.sh` (macOS/Linux) or `.\scripts\publish-github.ps1` (Windows).
> Enable **Template repository** at `https://github.com/winston21587/ai-engineering-workflow-starter/settings`.

---

## Directory Map

```text
ai-engineering-workflow-starter/
├── AGENTS.md                        # Single source of truth (<65 lines)
├── GEMINI.md                        # Strict 2-line Gemini / Antigravity discovery pointer
├── WORKFLOW.md                      # Fast-Track + 6-phase router mapped to native Antigravity commands
├── workflow.manifest.json           # Machine-readable registry (2 custom agents, 5 rules, 8 skills, 3 docs, 4 templates)
├── package.json                     # Zero-dependency npx bin + `npm test`
├── .github/                         # PR checklist & workflow-integrity.yml CI
├── .agents/
│   ├── agents/                      # verifier.md, security-auditor.md (built-in agents are NOT duplicated)
│   └── rules/                       # hexagonal-boundaries, agy-fast-io, transactional-outbox-idempotency, monorepo-contracts, learned-invariants
├── .agent/skills/                   # stack-selector, frontend-design, ui-polish, vibesec, trail-of-bits-audit,
│                                    # skill-vault-vetting, systematic-debugging, testing-and-tdd
├── docs/
│   ├── ARCHITECTURE.md | TECH_STACK_MATRIX.md | AI_ENGINEERING_PLAYBOOK.md
│   ├── templates/                   # SPEC, IMPLEMENTATION_PLAN, SWARM_BRIEF, POST_BUILD_REVIEW
│   └── examples/orders-refund/      # Illustrative format sample (SPEC, plan, post-build review)
├── scripts/
│   ├── install-workflow.mjs         # 1-command installer (--target existing | --new project | --modules)
│   ├── check-boundaries.mjs         # Mechanical Hexagonal, shared & barrel-import enforcer (zero deps)
│   ├── test-scripts.mjs             # Automated node:test suite (`npm test`, zero deps)
│   └── publish-github.{ps1,sh}      # GitHub publish helpers
└── src/                             # Hexagonal Core starter skeleton (main.ts, shared/, modules/_template/)
```

Released under the [MIT License](LICENSE).
