# AI Engineering Modular Workflow Starter

A lean, zero-duplication **Google Antigravity + Gemini** workflow starter (`https://github.com/winston21587/ai-engineering-workflow-starter`) with **1-command setup**, Hexagonal Core scaffolding, and mechanical CI boundary checks.

> **Single Source of Truth:** [`AGENTS.md`](AGENTS.md) (~60 lines) holds all core rules. [`WORKFLOW.md`](WORKFLOW.md) maps native Antigravity commands to custom repo files. See [`docs/examples/orders-refund/`](docs/examples/orders-refund/) for an illustrative format sample.

---

## Step-by-Step Walkthrough (Zero Guesswork)

Follow these exact steps in order from minute 0 to a verified, shipped feature.

### Step 1: Install the Workflow (Model: Fast / Flash — Low–Medium Effort)
Run **one** command in your terminal:

* **Existing project** (run inside your repo root — auto-detects stack & fills `AGENTS.md` Section 1):
  ```bash
  npx --yes github:winston21587/ai-engineering-workflow-starter --target .
  ```
* **Brand-new project** (creates folder, `.env`, Hexagonal `src/` skeleton, and starter modules):
  ```bash
  npx --yes github:winston21587/ai-engineering-workflow-starter --new ./my-app --modules orders,billing
  cd my-app
  ```
*(Optional flags: `--dry-run` to preview, `--no-github` to skip `.github/`, `--force` to overwrite.)*

### Step 2: Open in Antigravity & Share Your Project Idea (Model: Fast / Flash — Low–Medium)
Open the project folder in **Google Antigravity**. It auto-discovers `AGENTS.md`, `GEMINI.md`, `.agents/rules/`, and `.agent/skills/` automatically—you never have to edit `AGENTS.md` by hand.

Pick whichever way is easiest to feed in your project info:

* **Option A — Direct Chat Prompt (Brand-New Idea):**
  ```text
  I want to build [describe your app or idea in 1–3 sentences].
  Run .agent/skills/stack-selector/SKILL.md to recommend the stack and fill in Section 1 of AGENTS.md once I confirm.
  ```
* **Option B — From a Project Doc or PDF (PRD, Client Brief, Notes):**
  Drag-and-drop your `.pdf` / `.md` / `.txt` file into the Antigravity chat (or `@`-mention its path in the repo) and paste:
  ```text
  Read this project document [attach PDF/doc or @path/to/brief.pdf].
  Summarize the requirements, run .agent/skills/stack-selector/SKILL.md, and update Section 1 of AGENTS.md once I confirm.
  ```
* **Option C — Existing Repo (`--target .`):**
  Your stack & commands in `AGENTS.md` Section 1 were already auto-detected in Step 1—just jump straight to Step 3 (or ask Antigravity to verify Section 1).

### Step 3: Pick Your Track (Small Bug Fix vs. New Feature)
* **Small bug fix (`<= 2` `src/` files, zero contract changes) -> Fast-Track Mode (Model: Balanced — Medium):**
  Skip Steps 4 & 5. Paste:
  ```text
  Fast-track fix: [describe the bug]. Use systematic-debugging + vibesec + scoped test + node scripts/check-boundaries.mjs.
  ```
  Then jump straight to **Step 7** *(tag your PR title `[fast-track]`)*.
* **New feature, new app, or cross-module work -> Continue to Step 4.**

### Step 4: Discovery — Type `/grill-me` (Model: Reasoning / Pro — High)
Switch to **High** thinking effort and type (you can also attach a `.pdf`/doc here—`/grill-me` will only ask about gaps not already answered in your doc):
```text
/grill-me I want to build: [describe your feature/app, or reference the attached PDF/doc]. Save the final agreed spec to SPEC.md using docs/templates/SPEC.template.md.
```
* Answer Antigravity's questions **one at a time** (it gives `(Recommended)` defaults).
* **Done when:** `SPEC.md` is created and you agree with it.

### Step 5: Blueprint & Contract Lock — Type `/plan` (Model: Reasoning / Pro — High / XHigh)
Stay on **High** (or **XHigh** for complex multi-module features) and type:
```text
/plan Read SPEC.md and create implementation_plan.md using docs/templates/IMPLEMENTATION_PLAN.template.md. Lock src/modules/<domain>/index.ts contracts first. Do not write production code until I approve.
```
* *Building a brand-new UI?* Add: `Also use .agent/skills/frontend-design/SKILL.md to lock the visual thesis and mockup first.`
* **Done when:** You review `implementation_plan.md`, leave any edits, and reply **"Approved"**.

### Step 6: Execute in a Fresh Thread — Type `/goal` or `/swarm` (Model: Balanced — Medium)
1. **Open a New Conversation** (fresh thread) and switch down to **Balanced — Medium effort** to save tokens.
2. Pick one:
   * **Single-track feature:**
     ```text
     /goal Implement the approved implementation_plan.md against SPEC.md. Run scoped tests and node scripts/check-boundaries.mjs as you go.
     ```
   * **Multiple independent modules (zero overlapping file writes):**
     ```text
     /swarm Execute implementation_plan.md in parallel. Give each worker a 5-line brief from docs/templates/SWARM_BRIEF.template.md with zero overlapping write scopes.
     ```
3. If any check fails **twice** on the same issue, the worker stops (Two-Strike Rule) and asks you to unblock—escalate to **High** effort only if needed.

### Step 7: Verify (Isolated Subagents) & `/learn`
1. **Code & Architecture QA (Model: Reasoning / Pro — High):**
   ```text
   Delegate .agents/agents/verifier.md as an isolated self subagent to verify this diff against SPEC.md with command receipts and node scripts/check-boundaries.mjs.
   ```
2. **If UI changed (Model: Balanced — Medium):**
   ```text
   /browser Inspect desktop and mobile states, capture screenshots, and apply .agent/skills/ui-polish/SKILL.md for any layout or motion issues.
   ```
3. **If auth, billing, webhooks, or sensitive data changed (Model: Reasoning / Pro — High):**
   ```text
   Delegate .agents/agents/security-auditor.md as an isolated self subagent with .agent/skills/trail-of-bits-audit/SKILL.md.
   ```
4. **Optional — Batch Follow-Up Fixes:** Copy `docs/templates/POST_BUILD_REVIEW.template.md` -> `POST_BUILD_REVIEW.md` to separate UI tweaks, single-module bugs, and contract changes cleanly.
5. **Save Lessons (Model: Fast / Flash — Low–Medium):**
   ```text
   /learn Append the root cause and guardrail from this session to .agents/rules/learned-invariants.md.
   ```

---

## Model & Thinking Effort Cheat Sheet (Token Efficiency)

| Step | Stage | Model Tier | Thinking Effort |
| :--- | :--- | :--- | :--- |
| **1–2** | Setup, `stack-selector`, `AGENTS.md` Section 1 | Fast / Flash *(or Balanced)* | **Low–Medium** |
| **3** | Fast-Track bug fix (`<= 2` files) | Balanced | **Medium** *(High only on Strike 2)* |
| **4–5** | `/grill-me` (`SPEC.md`) & `/plan` (`implementation_plan.md`) | Reasoning / Pro | **High** *(XHigh for complex systems)* |
| **6** | Fresh thread -> `/goal`, `/swarm`, UI polish, `/browser` | Balanced | **Medium** |
| **7a** | Isolated `@verifier` & `security-auditor` | Reasoning / Pro | **High** |
| **7b** | `/learn` & read-only `research` recon | Fast / Flash | **Low–Medium** |

---

## Mechanical Guardrails & CI (`.github/workflows/workflow-integrity.yml`)

Every push and PR automatically runs:
* **`npm test`:** Zero-dependency `node:test` suite testing boundary rules (single-line, multi-line, dynamic `import()`, `require()`, `src/shared/` isolation), Antigravity rule frontmatter format, and installer auto-detection.
* **`node scripts/check-boundaries.mjs`:** Fails CI on cross-module deep imports, `src/shared/` -> `src/modules/` leaks, or external/outer-layer imports inside `domain/`.
* **Manifest, UTF-8, Non-Stub & Secret Checks:** Validates `workflow.manifest.json`, UTF-8 encoding, `>= 80`-byte non-stub content, YAML frontmatter, no `.env` commits, and secret-pattern scans.
* **Strict PR Spec & Fast-Track Gate:** PRs modifying `src/` (outside `_template/`) must add/update `SPEC.md` or `implementation_plan.md` in the same PR (not `DRAFT`). `[fast-track]` PRs are mechanically checked for `<= 2` `src/` files and zero contract (`index.ts`) changes.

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
