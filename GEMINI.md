# GEMINI.md — Native Gemini & Antigravity Entrypoint

> **Directive:** Read and strictly follow **`AGENTS.md`** as the single source of truth for this repository, then load **`WORKFLOW.md`** to route the current request to the right agents, rules, and skills.

## Quick Boot Summary for Gemini
1. **Treat this repo as an executable modular workflow.** Follow its rules automatically whenever this repository is mentioned or opened.
2. **Never bulk-read every file.** Use `AGENTS.md` (Section 6: Modular Routing Table) and `workflow.manifest.json` to fetch only the `.agents/agents/`, `.agents/rules/`, and `.agent/skills/` modules relevant to the active task.
3. **Never skip Discovery & Planning.** If no approved `SPEC.md` or `implementation_plan.md` exists for the user's request, begin with `.agent/skills/grill-me/SKILL.md`.
4. **Enforce Zero-Trust Verification.** Before declaring any implementation done, switch to `.agents/agents/verifier.md` (and `.agents/agents/browser-subagent.md` for UI changes).
