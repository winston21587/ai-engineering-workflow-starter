# AI Engineering Playbook (Google Antigravity + Neon + `/swarm`)

A field guide for spec-driven, high-velocity, secure AI software engineering using Google Antigravity and modular agent workflows.

---

## 1. The Core Antigravity Slash-Command Loop
Treat the IDE as a **spec-driven agentic pipeline** that separates discovery, planning, execution, and verification:

1. **Interrogate First (`/grill-me`):** Flip control to the agent. It reads the existing codebase first, then interviews you one question at a time with `(Recommended)` defaults until every architectural ambiguity is resolved and saved to `SPEC.md`.
2. **Lock the Blueprint (`/plan` + `/grill-me`):** Stack both commands so the agent outputs an `implementation_plan.md` listing every file to create or modify. Review, leave inline comments, and approve before any code is written.
3. **Execute with Context Hygiene (`/goal`):** Open a **fresh conversation thread** once `SPEC.md` is locked, then run `/goal`. Antigravity's Orchestrator handles unattended execution—using heavy reasoning models for planning and fast coding models for execution and tests.
4. **Compound Knowledge (`/learn`):** After resolving a tricky bug or establishing a repeatable convention, run `/learn` to distill the takeaway into a reusable rule or skill.

---

## 2. Context Engineering: Rules vs. Agent Skills
Keep context windows lean by separating **always-on invariants** from **on-demand workflows**:

| Mechanism | Location | Loading Strategy & Use Case |
| :--- | :--- | :--- |
| **Workspace Constitution** | `AGENTS.md` / `GEMINI.md` | Always loaded. Defines stack, folder boundaries, commands, and non-negotiable guardrails. |
| **Scoped Rules** | `.agents/rules/*.md` | Loaded via YAML frontmatter: `glob` (matching file patterns), `model_decision` (progressive disclosure), or `manual` (`@`-mention). Always-on security invariants live solely in `AGENTS.md` to avoid double injection. |
| **Agent Skills** | `.agent/skills/<name>/SKILL.md` | Multi-step procedures loaded **only** when the task matches the skill description. Prevents prompt bloat across 20+ workflows. |

---

## 3. Top Community Skills & UI ("Vibe Design") Techniques

### UI & Design Craft
* **Mockup-Before-Code:** Generate visual mockups first (via Nano Banana or **Google Stitch via MCP**) before scaffolding React/Tailwind components.
* **Browser Sub-Agent ("Vibe Check"):** Run the integrated Browser Sub-Agent to click flows, verify layouts, and capture screenshots/recordings as proof of correctness.
* **Visual Annotation Prompting:** Annotate directly on screenshots to specify spacing, alignment, and hierarchy fixes instead of writing paragraphs of CSS instructions.
* **Bundled UI Skills (`.agent/skills/`, consolidated for zero trigger overlap):**
  * `frontend-design`: Greenfield UI builds, landing pages, portfolios, and design systems (visual thesis, scoped Stitch MCP mockups, editorial typography, color tokens, and WCAG 2.1 AA).
  * `ui-polish`: Auditing, refining, or animating an existing UI (spacing/alignment/hierarchy/state audits, visual annotation fixes, Emil Kowalski-style springs, GPU-composited transitions, and `prefers-reduced-motion`).

### Engineering & Security Skills (`.agent/skills/`)
* `trail-of-bits-audit`: Security auditing, static analysis, and backend/API vulnerability checks.
* `vibesec`: Practical guardrails against common AI-generated vulnerabilities (injection, broken auth, insecure defaults).
* `skill-vault-vetting`: Vets third-party skills and MCP servers to prevent prompt injection and secret exfiltration.

---

## 4. Two-Layer Security Hardening

### Layer 1: Agent & Workspace Security
* **Vet Every Third-Party Skill & MCP Server:** Audit `SKILL.md` files and MCP configs before installing to prevent indirect prompt injection or credential exfiltration.
* **Least-Privilege Tooling:** Restrict terminal execution, destructive shell commands, and production database credentials; require explicit approval for irreversible actions.
* **Never Commit Secrets:** Enforce `.gitignore` rules, pre-commit secret scanning (`gitleaks` / `trufflehog`), and `.env.example` templates.

### Layer 2: Application Security
* **Validate All Inputs at Boundaries:** Use strict schema validation (Zod / Pydantic) on every API route and webhook.
* **Server-Side Auth & Tenant Isolation:** Never trust client-supplied user/tenant IDs; enforce RBAC and row-level checks on the server.
* **Parameterized Queries & Safe Defaults:** Never concatenate SQL strings; enforce CORS allowlists, rate limiting, security headers, and CSRF/XSS protections.

---

## 5. Performance & Quota Optimization Tricks
* **`agy-fast` & `agy-fast-io`:** Use lightweight I/O and fast-path optimizations (targeted file reads, scoped diffs, batched searches) to cut round-trip latency and avoid scanning `node_modules/`, `dist/`, or lockfiles.
* **Fresh Threads Between Phases:** Start a new thread after `/plan` finishes so `/goal` or `/swarm` runs on a clean, high-signal context window referencing `SPEC.md`.
* **Two-Strike Stop Rule:** Halt any worker that fails the same test or build twice and escalate to the planner to prevent quota-draining retry loops.
* **Scoped Test Commands:** Run targeted unit/module tests during iteration and reserve full test suites for the final `@verifier` gate.
* **MCP & Remote Agents:** Pull live schemas/logs via MCP instead of manual copy-pasting, and offload long refactors to cloud **Remote Agents** running in isolated VMs.
