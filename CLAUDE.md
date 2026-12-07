# CLAUDE.md — Auto-Discovery Pointer

Read and strictly follow **`AGENTS.md`** as the workspace constitution (single source of truth) and **`WORKFLOW.md`** as the 6-phase modular workflow router.

## Boot Rules
1. Treat this repository as an executable modular workflow.
2. Use progressive disclosure (`agy-fast-io`): load only the matching agent persona (`.agents/agents/`), scoped rules (`.agents/rules/`), and skills (`.agent/skills/<name>/SKILL.md`) indexed in `WORKFLOW.md` and `workflow.manifest.json`.
3. Never write production code before `SPEC.md` or `implementation_plan.md` is approved.
4. Always delegate `verifier`, `browser-subagent`, and `security-auditor` as isolated subagents before marking tasks done.
