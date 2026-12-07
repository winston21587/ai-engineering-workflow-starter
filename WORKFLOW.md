# WORKFLOW.md — Native Google Antigravity Modular Router

This repository builds **directly on Antigravity's built-in commands and subagents**—never shadowing or duplicating them. Only unique project architecture, security, UI craft, testing, and verification conventions live here.

First pick the right track (`agy-fast-io` progressive disclosure):

* **Track A — Fast-Track Mode (Small Bug Fix / `<= 2` `src/` Files / Zero Contract Changes):**
  Skip Phases 2 & 3 (`SPEC.md` and `implementation_plan.md`). Run `.agent/skills/systematic-debugging/SKILL.md` + `.agent/skills/vibesec/SKILL.md`, run scoped tests + `node scripts/check-boundaries.mjs`, and tag the PR `[fast-track]` (mechanically checked in CI).
* **Track B — Full 6-Phase Loop (New App, Feature, Cross-Module, or Contract Change):**
  Follow Phases 1–6 below using Antigravity's native slash commands. See `docs/examples/orders-refund/` for an illustrative reference sample.

```text
[ User Gives Prompt ]
         |
         v
+--------------------------------------------------------+
| PHASE 1: BOOT                                          |
| Native auto-discovery: AGENTS.md + GEMINI.md           |
| Load ONLY needed custom rule / skill / persona         |
+------------------------+-------------------------------+
                         |
                         v
+--------------------------------------------------------+
| PHASE 2: DISCOVERY (Native /grill-me)                  |
| Optional skill: stack-selector (greenfield only)       |
| Output: SPEC.md (from docs/templates/SPEC.template.md) |
+------------------------+-------------------------------+
                         |
                         v
+--------------------------------------------------------+
| PHASE 3: BLUEPRINT & CONTRACTS (Native /plan)          |
| Optional skill: frontend-design (greenfield UI only)   |
| Rules: hexagonal-boundaries, monorepo-contracts        |
| Output: implementation_plan.md + locked index.ts       |
|         [PAUSE FOR USER APPROVAL]                      |
+------------------------+-------------------------------+
                         | (Fresh Thread or /compact)
                         v
+--------------------------------------------------------+
| PHASE 4: EXECUTION (Native /goal OR /swarm)            |
| Skills: vibesec, testing-and-tdd, systematic-debugging |
| Guardrails: Zero-overlap files, 5-line briefs,         |
|             Two-Strike Stop Rule                       |
+------------------------+-------------------------------+
                         | (Isolated Subagents Only)
                         v
+--------------------------------------------------------+
| PHASE 5: VERIFICATION & POST-BUILD REVIEW              |
| - Isolated `self`: .agents/agents/verifier.md          |
| - Built-in `browser` subagent + ui-polish (if UI)      |
| - Isolated `self`: .agents/agents/security-auditor.md  |
| Output: Passing receipts + POST_BUILD_REVIEW.md        |
+------------------------+-------------------------------+
                         |
                         v
+--------------------------------------------------------+
| PHASE 6: COMPOUND KNOWLEDGE (Native /learn)            |
| Target: .agents/rules/learned-invariants.md            |
| Graduate to .agent/skills/ only after 3+ occurrences   |
+--------------------------------------------------------+
```

---

## Built-In Antigravity vs. Custom Repo Modules

| Intent / Task | Native Antigravity Feature | Custom Repo Files Loaded On Demand |
| :--- | :--- | :--- |
| **Explore codebase / read-only recon** | Built-in `research` subagent | `.agents/rules/agy-fast-io.md` |
| **Pick stack for a new project** | Main session | `.agent/skills/stack-selector/SKILL.md`, `docs/TECH_STACK_MATRIX.md` |
| **Clarify ambiguous requirements** | Native **`/grill-me`** | `docs/templates/SPEC.template.md` |
| **Plan & lock module contracts** | Native **`/plan`** | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/monorepo-contracts.md`, `.agents/rules/transactional-outbox-idempotency.md`, `docs/ARCHITECTURE.md`, `docs/templates/IMPLEMENTATION_PLAN.template.md` |
| **Greenfield UI / landing page / mockup** | Built-in `image-generator` (or Stitch MCP) | `.agent/skills/frontend-design/SKILL.md` |
| **Single-track execution** | Native **`/goal`** | `.agent/skills/vibesec/SKILL.md`, `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/transactional-outbox-idempotency.md` |
| **Parallel multi-module execution** | Native **`/swarm`** | `docs/templates/SWARM_BRIEF.template.md`, `.agent/skills/vibesec/SKILL.md`, `.agents/rules/monorepo-contracts.md` |
| **Diagnose a bug / Fast-Track fix** | Main session | `.agent/skills/systematic-debugging/SKILL.md`, `.agent/skills/vibesec/SKILL.md`, `.agents/rules/learned-invariants.md` |
| **Author unit / contract / E2E tests** | Main session | `.agent/skills/testing-and-tdd/SKILL.md` |
| **Adversarial QA verification (`@verifier`)** | Isolated **`self`** subagent | `.agents/agents/verifier.md` |
| **Live UI Vibe Check / polish / motion** | Built-in **`browser`** subagent (`/browser`) | `.agent/skills/ui-polish/SKILL.md`, `docs/templates/POST_BUILD_REVIEW.template.md` |
| **Pre-release security / IDOR audit** | Isolated **`self`** subagent | `.agents/agents/security-auditor.md`, `.agent/skills/trail-of-bits-audit/SKILL.md` |
| **Vet 3rd-party skill or MCP server** | Isolated **`self`** subagent | `.agents/agents/security-auditor.md`, `.agent/skills/skill-vault-vetting/SKILL.md` |
| **Record recurring bug / invariant** | Native **`/learn`** | `.agents/rules/learned-invariants.md` |
| **Free up context window** | Native **`/compact`** or fresh thread | `AGENTS.md` Section 5 |

---

## Model & Thinking Effort Routing (Maximize Token Quota)

Match your Antigravity model tier and thinking effort to each stage—save High/XHigh reasoning for architecture and security, and use Fast/Medium for mechanical setup and spec-locked execution:

| Stage / Task | Model Tier | Thinking Effort | Why |
| :--- | :--- | :--- | :--- |
| **Setup & Scaffolding** (`install-workflow.mjs`, `stack-selector`, `AGENTS.md` Section 1) | Fast / Flash (or Balanced) | **Low–Medium** | Mechanical CLI & matrix lookup; High effort wastes quota |
| **Read-Only Recon & `/learn`** (`research` subagent, `.agents/rules/learned-invariants.md`) | Fast / Flash | **Low–Medium** | File discovery and 3-line invariant appends are lightweight |
| **Fast-Track Bug Fix** (`<= 2` files) & **Phase 4 Execution** (`/goal`, `/swarm`, `ui-polish`, `browser`) | Balanced | **Medium** | Specs and `index.ts` contracts are already locked; escalate to **High** only on Strike 2 |
| **Phase 2 & 3: `/grill-me` & `/plan`** (Discovery, architecture, contract lock) | Reasoning / Pro | **High** *(XHigh for complex multi-module)* | High-leverage stage—catching design flaws before coding saves 10x tokens |
| **Phase 5: `@verifier` & `security-auditor`** (Isolated `self` subagent) | Reasoning / Pro | **High** | Adversarial review, IDOR checks, and edge-case hunting need deep reasoning |

---

## Key Phase Notes (Non-Obvious Project Rules)

* **Phase 2 (`/grill-me`):** Persist the agreed decisions to `SPEC.md` using `docs/templates/SPEC.template.md`.
* **Phase 3 (`/plan`):** Lock public DTOs and `src/modules/<domain>/index.ts` contracts *before* editing module internals, save to `implementation_plan.md` using `docs/templates/IMPLEMENTATION_PLAN.template.md`, and wait for user approval (`Status: APPROVED`).
* **Phase 4 (`/goal` or `/swarm`):** Open a fresh thread (or run `/compact`) pointing to `SPEC.md` and `implementation_plan.md`. For `/swarm`, assign **zero overlapping file writes** using the 5-line brief in `docs/templates/SWARM_BRIEF.template.md`, and obey the **Two-Strike Stop Rule** (halt after 2 identical failures with: *Invalid Assumption*, *Diagnostic Check*, and exact command output).
* **Phase 5 (Verification — Isolated Subagents Only):** Never run verification inline in the main thread. Delegate `.agents/agents/verifier.md` and `.agents/agents/security-auditor.md` via isolated `self` subagents, and visual UI checks via the built-in `browser` subagent. Use `docs/templates/POST_BUILD_REVIEW.template.md` to batch follow-up fixes by scope.
* **Phase 6 (`/learn`):** Append gotchas to `.agents/rules/learned-invariants.md` instead of bloating `AGENTS.md`. Promote to a new `.agent/skills/<name>/SKILL.md` only after 3+ occurrences, and register it in `workflow.manifest.json`.
