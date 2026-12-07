# WORKFLOW.md — Executable Modular AI Engineering Router

When an AI model reads this repository, first pick the right track (`agy-fast-io` progressive disclosure):

* **Track A — Fast-Track Mode (Small Bug Fix / `<= 2 Files` / No Contract or Schema Change):**
  Skip Phases 2 & 3 (`SPEC.md` and `implementation_plan.md`). Read only the affected files + `.agents/rules/learned-invariants.md`, apply the fix with `.agent/skills/vibesec/SKILL.md`, run scoped tests + `node scripts/check-boundaries.mjs`, and tag the PR `[fast-track]`.
* **Track B — Full 6-Phase Loop (New App, Feature, Cross-Module, or Contract Change):**
  Follow Phases 1–6 below. Do not skip phases unless the user explicitly provides an approved `SPEC.md` or `implementation_plan.md`. See `docs/examples/orders-refund/` for a completed end-to-end example.

```text
[ User Mentions Repo / Gives Prompt ]
                 |
                 v
+--------------------------------------------------------+
| PHASE 1: BOOT                                          |
| Read AGENTS.md, workflow.manifest.json & stack config  |
| Identify intent -> Load ONLY needed modules on demand  |
+------------------------+-------------------------------+
                         |
                         v
+--------------------------------------------------------+
| PHASE 2: DISCOVERY (/grill-me)                         |
| Agent: orchestrator-neon                               |
| Skills: grill-me (+ stack-selector if new project)     |
| Output: SPEC.md                                        |
+------------------------+-------------------------------+
                         |
                         v
+--------------------------------------------------------+
| PHASE 3: BLUEPRINT & CONTRACT LOCK (/plan)             |
| Agent: orchestrator-neon                               |
| Skills: plan-and-contract (+ frontend-design if new UI)|
| Rules: hexagonal-boundaries, monorepo-contracts        |
| Output: implementation_plan.md + locked index.ts /     |
|         packages/contracts [PAUSE FOR USER APPROVAL]   |
+------------------------+-------------------------------+
                         | (Recommend Fresh Thread)
                         v
+--------------------------------------------------------+
| PHASE 4: EXECUTION (/goal OR /swarm)                   |
| /goal: single-track focus | /swarm: parallel workers   |
| Agent: swarm-worker (or remote-agent for cloud VM)     |
| Guardrails: Zero-overlap files, 5-line briefs,         |
|             Two-Strike Stop Rule                       |
+------------------------+-------------------------------+
                         | (Delegate Isolated Subagents)
                         v
+--------------------------------------------------------+
| PHASE 5: ZERO-TRUST VERIFICATION & POST-BUILD REVIEW   |
| Isolated Subagents (NEVER inline in Orchestrator):     |
|   verifier + browser-subagent + security-auditor       |
| Skills: ui-polish, trail-of-bits-audit, vibesec        |
| Output: Passing checks + POST_BUILD_REVIEW.md routing  |
+------------------------+-------------------------------+
                         |
                         v
+--------------------------------------------------------+
| PHASE 6: COMPOUND KNOWLEDGE (/learn)                   |
| Skill: learn-and-compound                              |
| Output: New rule in .agents/rules/ or skill update     |
+--------------------------------------------------------+
```

---

## Modular Routing Table (User Intent -> Exact File Paths)

Load **only** the rows matching the active request (security invariants live in `AGENTS.md` and are always active):

| User Intent / Trigger | Target Phase | Agent Persona(s) | Scoped Rule(s) | Skill(s) & Reference Doc(s) |
| :--- | :--- | :--- | :--- | :--- |
| **Boot / first contact with repo** | Phase 1: Boot | `.agents/agents/orchestrator-neon.md` | `.agents/rules/agy-fast-io.md` | `AGENTS.md`, `workflow.manifest.json` |
| **Start a greenfield project / pick a tech stack** | Phase 2: Discovery | `.agents/agents/orchestrator-neon.md` | `.agents/rules/agy-fast-io.md` | `.agent/skills/stack-selector/SKILL.md`, `.agent/skills/grill-me/SKILL.md`, `docs/TECH_STACK_MATRIX.md` |
| **Add a feature / resolve ambiguous requirements (`/grill-me`)** | Phase 2: Discovery | `.agents/agents/orchestrator-neon.md` | `.agents/rules/agy-fast-io.md` | `.agent/skills/grill-me/SKILL.md`, `docs/templates/SPEC.template.md` |
| **Plan approved `SPEC.md` & lock contracts (`/plan`)** | Phase 3: Blueprint | `.agents/agents/orchestrator-neon.md` | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/monorepo-contracts.md`, `.agents/rules/transactional-outbox-idempotency.md` | `.agent/skills/plan-and-contract/SKILL.md`, `docs/ARCHITECTURE.md`, `docs/templates/IMPLEMENTATION_PLAN.template.md` |
| **Greenfield UI build, landing page, or design system** | Phase 3: Blueprint | `.agents/agents/orchestrator-neon.md` | `.agents/rules/agy-fast-io.md` | `.agent/skills/frontend-design/SKILL.md`, `docs/AI_ENGINEERING_PLAYBOOK.md` |
| **Single-track execution (`/goal`)** | Phase 4: Execution | `.agents/agents/swarm-worker.md` | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/agy-fast-io.md`, `.agents/rules/transactional-outbox-idempotency.md` | `.agent/skills/agy-fast-optimization/SKILL.md`, `.agent/skills/vibesec/SKILL.md` |
| **Parallel multi-agent execution (`/swarm`)** | Phase 4: Execution | `.agents/agents/orchestrator-neon.md`, `.agents/agents/swarm-worker.md` | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/monorepo-contracts.md`, `.agents/rules/agy-fast-io.md` | `.agent/skills/swarm-orchestration/SKILL.md`, `.agent/skills/agy-fast-optimization/SKILL.md`, `.agent/skills/vibesec/SKILL.md`, `docs/templates/SWARM_BRIEF.template.md` |
| **Diagnose a bug, failing test, or Fast-Track fix** | Track A / Phase 4 | `.agents/agents/swarm-worker.md` | `.agents/rules/learned-invariants.md`, `.agents/rules/agy-fast-io.md` | `.agent/skills/systematic-debugging/SKILL.md`, `.agent/skills/vibesec/SKILL.md` |
| **Write unit, contract, or E2E test suites (TDD)** | Phase 4: Execution | `.agents/agents/swarm-worker.md` | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/agy-fast-io.md` | `.agent/skills/testing-and-tdd/SKILL.md` |
| **Offload long-running refactor / cloud PR** | Phase 4: Execution | `.agents/agents/remote-agent.md` | `.agents/rules/hexagonal-boundaries.md` | `.agent/skills/agy-fast-optimization/SKILL.md`, `.agent/skills/vibesec/SKILL.md` |
| **Verify completed implementation (`@verifier`)** | Phase 5: Verification | `.agents/agents/verifier.md` *(isolated subagent)* | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/monorepo-contracts.md` | `.agent/skills/vibesec/SKILL.md`, `.agent/skills/agy-fast-optimization/SKILL.md` |
| **Audit, polish, or animate an existing UI / review annotations** | Phase 5: Verification | `.agents/agents/browser-subagent.md` *(isolated subagent)* | `.agents/rules/agy-fast-io.md` | `.agent/skills/ui-polish/SKILL.md`, `docs/templates/POST_BUILD_REVIEW.template.md` |
| **Batch & route post-build feedback** | Phase 5: Verification | `.agents/agents/orchestrator-neon.md` | `.agents/rules/agy-fast-io.md` | `docs/templates/POST_BUILD_REVIEW.template.md` |
| **Deep pre-release security / auth / billing / IDOR audit** | Phase 5: Verification | `.agents/agents/security-auditor.md` *(isolated subagent)* | `.agents/rules/transactional-outbox-idempotency.md` | `.agent/skills/trail-of-bits-audit/SKILL.md` |
| **Vet third-party `SKILL.md` or MCP server** | Phase 5: Verification | `.agents/agents/security-auditor.md` *(isolated subagent)* | `.agents/rules/agy-fast-io.md` | `.agent/skills/skill-vault-vetting/SKILL.md` |
| **Capture lessons learned / recurring fixes (`/learn`)** | Phase 6: Compound | `.agents/agents/orchestrator-neon.md` | `.agents/rules/agy-fast-io.md`, `.agents/rules/learned-invariants.md` | `.agent/skills/learn-and-compound/SKILL.md` |

---

## Model-Tier Routing (Cost & Reasoning Hygiene)

Match subagent model strength to task complexity so quota isn't wasted on simple reads and weak models aren't used for architecture or security:

| Tier | Recommended Use | Agents |
| :--- | :--- | :--- |
| **Fast / Read-Only** | Repo recon, targeted file discovery, symbol lookups | Read-only research subagents |
| **Builder (Balanced)** | Scoped module implementation, UI polish, browser checks | `swarm-worker`, `browser-subagent`, `remote-agent` |
| **Reasoning / Brain** | Discovery, contract locking, adversarial verification, security audits | `orchestrator-neon`, `verifier` (`@verifier`), `security-auditor` |

---

## Cross-Tool Portability (Antigravity vs. Claude Code, Cursor & Copilot)

Slash commands like `/grill-me`, `/plan`, `/goal`, `/swarm`, `/learn`, Stitch MCP, and Browser Sub-Agent are **Google Antigravity-native** primitives. In other tools, invoke the exact same markdown files directly:

| Workflow Concept | Google Antigravity | Claude Code | Cursor | GitHub Copilot |
| :--- | :--- | :--- | :--- | :--- |
| **Discovery** | `/grill-me` | `"Follow .agent/skills/grill-me/SKILL.md"` | `@grill-me/SKILL.md` in Composer | Reference `grill-me/SKILL.md` in Chat |
| **Blueprint & Plan** | `/plan` | Plan Mode + `plan-and-contract/SKILL.md` | Composer Plan + `plan-and-contract` | Ask to write `implementation_plan.md` |
| **Execution** | `/goal` or `/swarm` | Fresh session or Agent Teams / worktrees | New Composer chat per module | Scoped edits per module |
| **Isolated Verification** | Isolated subagent (`@verifier`, `browser-subagent`, `security-auditor`) | Subagent (`Agent` tool) or separate clean session | Separate Composer review chat | Separate PR review / CLI check |
| **Boundary Check** | `node scripts/check-boundaries.mjs` | `node scripts/check-boundaries.mjs` | `node scripts/check-boundaries.mjs` | CI + `node scripts/check-boundaries.mjs` |

---

## Phase-by-Phase Execution Instructions

### Phase 1: Boot
1. Read `AGENTS.md` (single source of truth for workspace invariants and security), `workflow.manifest.json`, and **Section 1** of `AGENTS.md` (project stack & commands).
2. Match the user's request to a row in the **Modular Routing Table** above and load only the listed files.
3. Explicitly state to the user which **Phase**, **Agent Persona**, **Rules**, and **Skills** are active.

### Phase 2: Discovery (`/grill-me`)
* **Activate:** `.agents/agents/orchestrator-neon.md` + `.agent/skills/grill-me/SKILL.md`.
* **If greenfield project:** Also load `.agent/skills/stack-selector/SKILL.md` and `docs/TECH_STACK_MATRIX.md` to populate `AGENTS.md` Section 1.
* **Deliverable:** Write `SPEC.md` using `docs/templates/SPEC.template.md`.

### Phase 3: Blueprint & Contract Lock (`/plan`)
* **Activate:** `.agents/agents/orchestrator-neon.md` + `.agent/skills/plan-and-contract/SKILL.md` + `docs/ARCHITECTURE.md`.
* **Rules:** `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/monorepo-contracts.md`, `.agents/rules/transactional-outbox-idempotency.md`.
* **If building greenfield UI:** Load `.agent/skills/frontend-design/SKILL.md` (scoping Stitch MCP tools to this skill only) to commit to a visual thesis, color/WCAG tokens, and mockup before writing code.
* **Deliverable:** Write `implementation_plan.md` using `docs/templates/IMPLEMENTATION_PLAN.template.md` and lock shared DTOs in `index.ts` / `packages/contracts/`. **Stop and wait for explicit user approval.**

### Phase 4: Execution (`/goal` or `/swarm`)
* **Context Hygiene:** Recommend opening a **fresh conversation thread** referencing the approved `SPEC.md` and `implementation_plan.md`.
* **Execution Modes:**
  * **`/goal` (Single-Track):** Sequential, tightly coupled work or small focused features.
  * **`/swarm` (Parallel Zero-Overlap):** Independent tasks with zero overlapping file writes, each given a 5-line brief via `docs/templates/SWARM_BRIEF.template.md`.
  * **Remote Agent:** `.agents/agents/remote-agent.md` for long-running async refactors in an isolated cloud VM.
* **Activate:** `.agents/agents/swarm-worker.md` + `.agent/skills/swarm-orchestration/SKILL.md` (for `/swarm`) + `.agent/skills/agy-fast-optimization/SKILL.md` + `.agent/skills/vibesec/SKILL.md` (inline coding guardrails).
* **Refining or animating existing UI:** Load `.agent/skills/ui-polish/SKILL.md`.
* **Guardrail:** Enforce the **Two-Strike Stop Rule** — halt and escalate to `orchestrator-neon` after two failed attempts on the same issue.

### Phase 5: Zero-Trust Verification & Post-Build Review (Isolated Subagents Only)
* **Mandatory Isolated Subagent Offloading:** Always delegate `verifier`, `browser-subagent`, and `security-auditor` as **isolated subagents**—never run them inline in the main Orchestrator thread—so bulky test logs, screenshots, and static analysis outputs never pollute main context. Return only concise `PASS` / `CHANGES REQUESTED` summaries and artifact paths to the Orchestrator.
* **Core QA Gate:** Delegate `.agents/agents/verifier.md` (`@verifier`). Execution workers never self-approve.
* **UI Changes:** Delegate `.agents/agents/browser-subagent.md` (UI Vibe Check) + `.agent/skills/ui-polish/SKILL.md`.
* **Auth, Billing, Webhooks, or Pre-Release Audits:** Delegate `.agents/agents/security-auditor.md` + `.agent/skills/trail-of-bits-audit/SKILL.md` (and `skill-vault-vetting` for Layer 1 skill/MCP audits).
* **Post-Build Review Routing:** After verification artifacts are ready, use `docs/templates/POST_BUILD_REVIEW.template.md` to batch feedback by scope (UI annotations -> `browser-subagent` + `ui-polish`; single-module fixes -> CLI/IDE; contract/flow changes -> `orchestrator-neon` + fresh thread).

### Phase 6: Compound Knowledge (`/learn`)
* **Activate:** `.agent/skills/learn-and-compound/SKILL.md`.
* **Deliverable:** Append project-specific regressions/gotchas to `.agents/rules/learned-invariants.md` (graduate to `.agent/skills/<name>/SKILL.md` only after 3+ occurrences), and register any new rules/skills in `workflow.manifest.json` and `WORKFLOW.md` (do not bloat `AGENTS.md`).
