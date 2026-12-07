# WORKFLOW.md — Executable 6-Phase Modular AI Engineering Router

When an AI model reads this repository, it must determine which phase the user is in and execute **only the modules required for that phase** (`agy-fast-io` progressive disclosure). Do not skip phases unless the user explicitly provides an approved artifact (`SPEC.md` or `implementation_plan.md`).

```text
[ User Mentions Repo / Gives Prompt ]
                 │
                 ▼
┌────────────────────────────────────────────────────────┐
│ PHASE 1: BOOT                                          │
│ Read AGENTS.md, workflow.manifest.json & stack config  │
│ Identify intent -> Load ONLY needed modules on demand  │
└────────────────────────┬───────────────────────────────┘
                         │
                         ▼
┌────────────────────────────────────────────────────────┐
│ PHASE 2: DISCOVERY (/grill-me)                         │
│ Agent: orchestrator-neon                               │
│ Skills: grill-me (+ stack-selector if new project)     │
│ Output: SPEC.md                                        │
└────────────────────────┬───────────────────────────────┘
                         │
                         ▼
┌────────────────────────────────────────────────────────┐
│ PHASE 3: BLUEPRINT & CONTRACT LOCK (/plan)             │
│ Agent: orchestrator-neon                               │
│ Skills: plan-and-contract (+ frontend-design if UI)    │
│ Rules: hexagonal-boundaries, monorepo-contracts        │
│ Output: implementation_plan.md + locked index.ts /     │
│         packages/contracts [PAUSE FOR USER APPROVAL]   │
└────────────────────────┬───────────────────────────────┘
                         │ (Recommend Fresh Thread)
                         ▼
┌────────────────────────────────────────────────────────┐
│ PHASE 4: EXECUTION (/goal OR /swarm)                   │
│ /goal: single-track focus | /swarm: parallel workers   │
│ Agent: swarm-worker (or remote-agent for cloud VM)     │
│ Guardrails: Zero-overlap files, 5-line briefs,         │
│             Two-Strike Stop Rule                       │
└────────────────────────┬───────────────────────────────┘
                         │
                         ▼
┌────────────────────────────────────────────────────────┐
│ PHASE 5: ZERO-TRUST VERIFICATION (@verifier)           │
│ Agents: verifier + browser-subagent (UI Vibe Check) +  │
│         security-auditor (sensitive/auth/payment code) │
│ Skills: impeccable, trail-of-bits-audit, vibesec       │
│ Output: Passing checks + screenshots/audit report      │
└────────────────────────┬───────────────────────────────┘
                         │
                         ▼
┌────────────────────────────────────────────────────────┐
│ PHASE 6: COMPOUND KNOWLEDGE (/learn)                   │
│ Skill: learn-and-compound                              │
│ Output: New rule in .agents/rules/ or skill update     │
└────────────────────────────────────────────────────────┘
```

---

## Modular Routing Table (User Intent -> Exact File Paths)

Load **only** the rows matching the active request (do not bulk-read unused files):

| User Intent / Trigger | Target Phase | Agent Persona(s) | Scoped Rule(s) | Skill(s) & Reference Doc(s) |
| :--- | :--- | :--- | :--- | :--- |
| **Boot / first contact with repo** | Phase 1: Boot | `.agents/agents/orchestrator-neon.md` | `.agents/rules/security-non-negotiables.md`, `.agents/rules/agy-fast-io.md` | `AGENTS.md`, `workflow.manifest.json` |
| **Start a greenfield project / pick a tech stack** | Phase 2: Discovery | `.agents/agents/orchestrator-neon.md` | `.agents/rules/security-non-negotiables.md`, `.agents/rules/agy-fast-io.md` | `.agent/skills/stack-selector/SKILL.md`, `.agent/skills/grill-me/SKILL.md`, `docs/TECH_STACK_MATRIX.md` |
| **Add a feature / resolve ambiguous requirements (`/grill-me`)** | Phase 2: Discovery | `.agents/agents/orchestrator-neon.md` | `.agents/rules/security-non-negotiables.md`, `.agents/rules/agy-fast-io.md` | `.agent/skills/grill-me/SKILL.md`, `docs/templates/SPEC.template.md` |
| **Plan approved `SPEC.md` & lock contracts (`/plan`)** | Phase 3: Blueprint | `.agents/agents/orchestrator-neon.md` | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/monorepo-contracts.md`, `.agents/rules/transactional-outbox-idempotency.md` | `.agent/skills/plan-and-contract/SKILL.md`, `docs/ARCHITECTURE.md`, `docs/templates/IMPLEMENTATION_PLAN.template.md` |
| **Design new UI, landing page, or palette before coding** | Phase 3: Blueprint | `.agents/agents/orchestrator-neon.md` | `.agents/rules/security-non-negotiables.md` | `.agent/skills/frontend-design/SKILL.md`, `.agent/skills/taste/SKILL.md`, `.agent/skills/uiux-designer/SKILL.md`, `docs/AI_ENGINEERING_PLAYBOOK.md` |
| **Single-track execution (`/goal`)** | Phase 4: Execution | `.agents/agents/swarm-worker.md` | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/security-non-negotiables.md`, `.agents/rules/agy-fast-io.md`, `.agents/rules/transactional-outbox-idempotency.md` | `.agent/skills/agy-fast-optimization/SKILL.md`, `.agent/skills/vibesec/SKILL.md` |
| **Parallel multi-agent execution (`/swarm`)** | Phase 4: Execution | `.agents/agents/orchestrator-neon.md`, `.agents/agents/swarm-worker.md` | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/monorepo-contracts.md`, `.agents/rules/security-non-negotiables.md`, `.agents/rules/agy-fast-io.md` | `.agent/skills/swarm-orchestration/SKILL.md`, `.agent/skills/agy-fast-optimization/SKILL.md`, `.agent/skills/vibesec/SKILL.md`, `docs/templates/SWARM_BRIEF.template.md` |
| **Implement frontend motion & micro-interactions** | Phase 4: Execution | `.agents/agents/swarm-worker.md` | `.agents/rules/security-non-negotiables.md` | `.agent/skills/design-engineering/SKILL.md`, `.agent/skills/uiux-designer/SKILL.md` |
| **Offload long-running refactor / cloud PR** | Phase 4: Execution | `.agents/agents/remote-agent.md` | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/security-non-negotiables.md` | `.agent/skills/agy-fast-optimization/SKILL.md`, `.agent/skills/vibesec/SKILL.md` |
| **Verify completed implementation (`@verifier`)** | Phase 5: Verification | `.agents/agents/verifier.md` | `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/monorepo-contracts.md`, `.agents/rules/security-non-negotiables.md` | `.agent/skills/vibesec/SKILL.md`, `.agent/skills/agy-fast-optimization/SKILL.md` |
| **Visual UI Vibe Check / polish existing UI** | Phase 5: Verification | `.agents/agents/browser-subagent.md` | `.agents/rules/security-non-negotiables.md` | `.agent/skills/impeccable/SKILL.md`, `.agent/skills/uiux-designer/SKILL.md` |
| **Deep security / auth / billing / webhook audit** | Phase 5: Verification | `.agents/agents/security-auditor.md` | `.agents/rules/security-non-negotiables.md`, `.agents/rules/transactional-outbox-idempotency.md` | `.agent/skills/trail-of-bits-audit/SKILL.md`, `.agent/skills/vibesec/SKILL.md` |
| **Vet third-party `SKILL.md` or MCP server** | Phase 5: Verification | `.agents/agents/security-auditor.md` | `.agents/rules/security-non-negotiables.md` | `.agent/skills/skill-vault-vetting/SKILL.md` |
| **Capture lessons learned / recurring fixes (`/learn`)** | Phase 6: Compound | `.agents/agents/orchestrator-neon.md` | `.agents/rules/agy-fast-io.md` | `.agent/skills/learn-and-compound/SKILL.md` |

---

## Phase-by-Phase Execution Instructions

### Phase 1: Boot
1. Read `AGENTS.md` (workspace constitution), `workflow.manifest.json` (module registry), and **Section 1** of `AGENTS.md` (project stack & commands config).
2. Match the user's request to a row in the **Modular Routing Table** above.
3. Load only the listed agent persona(s), scoped rule(s), and skill(s).
4. Explicitly state to the user which **Phase**, **Agent Persona**, **Rules**, and **Skills** are active.

### Phase 2: Discovery (`/grill-me`)
* **Activate:** `.agents/agents/orchestrator-neon.md` + `.agent/skills/grill-me/SKILL.md`.
* **If greenfield project:** Also load `.agent/skills/stack-selector/SKILL.md` and `docs/TECH_STACK_MATRIX.md` to select and populate stack config in `AGENTS.md` Section 1.
* **Deliverable:** Write `SPEC.md` using `docs/templates/SPEC.template.md`.

### Phase 3: Blueprint & Contract Lock (`/plan`)
* **Activate:** `.agents/agents/orchestrator-neon.md` + `.agent/skills/plan-and-contract/SKILL.md` + `docs/ARCHITECTURE.md`.
* **Rules:** `.agents/rules/hexagonal-boundaries.md`, `.agents/rules/monorepo-contracts.md`, `.agents/rules/transactional-outbox-idempotency.md`.
* **If UI work is included:** Load `.agent/skills/frontend-design/SKILL.md` (plus `taste` / `uiux-designer` as needed) to commit to a visual thesis and mockup before writing code.
* **Deliverable:** Write `implementation_plan.md` using `docs/templates/IMPLEMENTATION_PLAN.template.md` and lock shared DTOs in `index.ts` / `packages/contracts/`. **Stop and wait for explicit user approval.**

### Phase 4: Execution (`/goal` or `/swarm`)
* **Context Hygiene:** Recommend opening a **fresh conversation thread** referencing the approved `SPEC.md` and `implementation_plan.md`.
* **Choose Execution Mode:**
  * **`/goal` (Single-Track):** Use for sequential, tightly coupled work or small focused features.
  * **`/swarm` (Parallel Zero-Overlap):** Use when `implementation_plan.md` defines independent tasks with zero overlapping file writes. Give every worker a mandatory 5-line brief via `docs/templates/SWARM_BRIEF.template.md`.
  * **Remote Agent:** Use `.agents/agents/remote-agent.md` for long-running async refactors in an isolated cloud VM.
* **Activate:** `.agents/agents/swarm-worker.md` + `.agent/skills/swarm-orchestration/SKILL.md` (when fanning out) + `.agent/skills/agy-fast-optimization/SKILL.md` + `.agent/skills/vibesec/SKILL.md`.
* **UI Polish (when editing frontend):** Load `.agent/skills/design-engineering/SKILL.md` and `.agent/skills/uiux-designer/SKILL.md`.
* **Guardrail:** Enforce the **Two-Strike Stop Rule** — halt and escalate to `orchestrator-neon` after two failed attempts on the same issue.

### Phase 5: Zero-Trust Verification (`@verifier`)
* **Activate:** `.agents/agents/verifier.md` (mandatory independent QA pass).
* **For UI changes:** Run `.agents/agents/browser-subagent.md` (UI Vibe Check) + `.agent/skills/impeccable/SKILL.md`.
* **For auth, billing, webhooks, sensitive data, or third-party skills/MCP:** Run `.agents/agents/security-auditor.md` + `.agent/skills/trail-of-bits-audit/SKILL.md` (and `skill-vault-vetting` for Layer 1 audits).
* **Rule:** Execution workers never self-approve.

### Phase 6: Compound Knowledge (`/learn`)
* **Activate:** `.agent/skills/learn-and-compound/SKILL.md`.
* **Deliverable:** Distill recurring bugs, architectural invariants, or repeatable workflows into new/updated rules in `.agents/rules/*.md` or skills in `.agent/skills/<name>/SKILL.md`, and register them in `workflow.manifest.json`, `AGENTS.md` (Section 6), and this routing table.
