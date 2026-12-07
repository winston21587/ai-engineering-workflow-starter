# CLAUDE.md — Auto-Discovery Pointer

Read and strictly follow **`AGENTS.md`** as the workspace constitution and **`WORKFLOW.md`** as the 6-phase modular workflow router.

## Boot Rules
1. Treat this repository as an executable modular workflow.
2. Use progressive disclosure (`agy-fast-io`): load only the matching agent persona (`.agents/agents/`), scoped rules (`.agents/rules/`), and skills (`.agent/skills/<name>/SKILL.md`) listed in `AGENTS.md` and `workflow.manifest.json`.
3. Never write production code before `SPEC.md` or `implementation_plan.md` is approved.
4. Route completed work through `.agents/agents/verifier.md` (`@verifier`) before marking tasks done.
