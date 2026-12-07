# AI Engineering Modular Workflow Starter

A lean, self-bootstrapping **Modular AI Software Engineering Workflow** template (`https://github.com/winston21587/ai-engineering-workflow-starter`) with mechanical Hexagonal boundary checks, progressive context loading, and cross-tool portability.

> **Single Source of Truth:** Core rules live in [`AGENTS.md`](AGENTS.md) (~60 lines). Phase routing, Fast-Track Mode, Model-Tier Routing, and Claude/Cursor/Copilot equivalents live in [`WORKFLOW.md`](WORKFLOW.md). See a completed worked example in [`docs/examples/orders-refund/`](docs/examples/orders-refund/).

---

## How to Use This Workflow in a New Project (Step-by-Step)

### Step 1: Create Your Project From This Template
1. Open `https://github.com/winston21587/ai-engineering-workflow-starter` and click **Use this template** -> **Create a new repository**.
2. Clone your new repo and set up your local `.env`:

```bash
git clone https://github.com/winston21587/<your-new-project>.git
cd <your-new-project>
cp .env.example .env    # Windows PowerShell: Copy-Item .env.example .env
```

### Step 2: Know Which Folders & Files You Need
You don't need to edit the workflow files—just know what stays as-is vs. what you create for your app:

| Folder / File | Keep or Edit? | What It's For |
| :--- | :--- | :--- |
| `AGENTS.md` | **Edit Section 1** | Fill in your project's stack & `install` / `typecheck` / `test` / `lint` / `build` commands |
| `GEMINI.md`, `CLAUDE.md`, `.cursorrules`, `.github/copilot-instructions.md` | **Keep as-is** | Auto-discovery pointers so your AI tool loads `AGENTS.md` automatically |
| `WORKFLOW.md`, `workflow.manifest.json`, `.agents/`, `.agent/skills/` | **Keep as-is** | The workflow engine (6 agents, 5 rules, 13 skills loaded on demand) |
| `scripts/check-boundaries.mjs` & `.github/workflows/workflow-integrity.yml` | **Keep as-is** | Automated Hexagonal boundary check, frontmatter validation & secret scan |
| `src/modules/_template/` | **Copy per domain** | Duplicate once per business domain (e.g., `src/modules/orders/`, `src/modules/billing/`) |
| `src/shared/` & `src/main.ts` | **Build your app here** | Cross-cutting primitives (`Logger`, `EventBus`, `IdempotencyStore`) and app entrypoint |
| `SPEC.md`, `implementation_plan.md`, `POST_BUILD_REVIEW.md` | **Generated at root** | Created by the AI during Phases 2, 3, and 5 (templates live in `docs/templates/`) |

### Step 3: Set Up Your Tech Stack & Module Folders
1. Open the repo in **Google Antigravity** (or Claude Code / Cursor). The AI reads `AGENTS.md` automatically.
2. If you haven't chosen a stack yet, ask the AI:
   ```text
   Run .agent/skills/stack-selector/SKILL.md for my project: [describe your app].
   Update Section 1 of AGENTS.md once we agree on the stack.
   ```
3. Initialize your chosen framework/package manager (e.g. `pnpm init`, Next.js, Fastify, FastAPI) and create your first bounded-context module(s) by copying `_template`:
   ```bash
   # Example: create orders and billing modules
   cp -r src/modules/_template src/modules/orders
   cp -r src/modules/_template src/modules/billing
   ```
   *(PowerShell: `Copy-Item -Recurse src/modules/_template src/modules/orders`)*

### Step 4: Build Features Using the Exact Workflow Commands

**For a small bug fix (`<= 2 files`, no contract/schema change) — Fast-Track Mode:**
```text
Fast-track fix: [describe bug]. Follow AGENTS.md (vibesec + scoped test + boundary check).
```
Then run:
```bash
node scripts/check-boundaries.mjs
```
*(Tag your PR title with `[fast-track]` so CI skips the `SPEC.md` gate.)*

**For a new feature or multi-module build — Full 6-Phase Loop:**
1. **Discover & Spec:** Type `/grill-me` (answer 1 question at a time) -> AI writes `SPEC.md`.
2. **Plan & Lock Contracts:** Type `/plan` -> AI locks `src/modules/<domain>/index.ts` contracts and writes `implementation_plan.md` -> **review and approve before any code is written**.
   * *Building a new UI?* Ask the AI to use `.agent/skills/frontend-design/SKILL.md` during `/plan` for a mockup before coding.
3. **Execute (Open a Fresh Chat Thread!):** Start a clean thread referencing `SPEC.md` and `implementation_plan.md`:
   * Type `/goal` for a single-track feature, **or**
   * Type `/swarm` if modules have zero overlapping file writes.
4. **Verify (Isolated Subagents + Local Check):**
   * Ask the Orchestrator to delegate `@verifier` (and `browser-subagent` + `ui-polish` if UI changed, or `security-auditor` for auth/billing) as **isolated subagents**.
   * Run your project's typecheck/tests plus the mechanical boundary check:
     ```bash
     node scripts/check-boundaries.mjs
     ```
5. **Post-Build Review (Optional):** Copy `docs/templates/POST_BUILD_REVIEW.template.md` -> `POST_BUILD_REVIEW.md` to batch UI annotations, logic fixes, and contract changes cleanly.
6. **Compound Knowledge:** After fixing any tricky bug or gotcha, type `/learn` -> appends a 3-line invariant to `.agents/rules/learned-invariants.md`.

> **Using Claude Code, Cursor, or Copilot instead of Antigravity?** Slash commands like `/grill-me`, `/plan`, `/goal`, `/swarm`, `/learn` are Antigravity-native. Use the **Cross-Tool Portability** table in [`WORKFLOW.md`](WORKFLOW.md) to run the exact same skills by file path.

---

## Adding This Workflow to an Existing Project

### Option A: Zero-Dependency Installer Script (Recommended)
Clone this template once, then inject the workflow files and boundary checker into any existing repo without touching your `src/` or `.env`:

```bash
node scripts/install-workflow.mjs --target /path/to/your-existing-repo --dry-run
node scripts/install-workflow.mjs --target /path/to/your-existing-repo --with-github
```

Then fill in **Section 1** of `AGENTS.md` in your existing repo and start with `/grill-me`.

### Option B: Paste the Repo URL in Any AI Session (No Local Copy)
```text
Read https://github.com/winston21587/ai-engineering-workflow-starter starting from AGENTS.md and WORKFLOW.md.
Use workflow.manifest.json for progressive disclosure and follow Fast-Track Mode (<=2 files, no contract change) or the Full 6-Phase Loop.
I want to build: [describe your app or feature].
```

---

## Mechanical Guardrails & CI (`.github/workflows/workflow-integrity.yml`)

Every push and PR automatically runs:
* **Hexagonal & Barrel Boundary Check:** `node scripts/check-boundaries.mjs` fails CI on cross-module deep imports or framework/ORM/SDK imports inside `domain/`.
* **Manifest & Non-Stub Check:** Validates `workflow.manifest.json`, confirms every referenced file exists, is `>= 80` bytes, and has zero `TODO`/`FIXME`/`TBD` stubs.
* **YAML Frontmatter Check:** Validates `name`/`description` on every `.agent/skills/*/SKILL.md` and `trigger`/`description` on every `.agents/rules/*.md`.
* **Secret & `.env` Protection:** Blocks committed `.env` files and scans for common leaked key/token patterns.
* **PR Spec Gate:** PRs touching `src/` outside `_template/` require `SPEC.md` or `implementation_plan.md` unless titled `[fast-track]`.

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
│   ├── check-boundaries.mjs                # Mechanical Hexagonal & barrel-import enforcer (zero deps)
│   ├── install-workflow.mjs                # Inject workflow into existing repos (zero deps)
│   └── publish-github.{ps1,sh}             # GitHub publish helpers
└── src/                                    # Hexagonal Core starter skeleton (main.ts, shared/, modules/_template/)
```

Released under the [MIT License](LICENSE).
