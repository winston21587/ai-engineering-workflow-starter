---
name: learn-and-compound
description: Use after fixing a tricky bug, resolving an architectural edge case, or establishing a reusable pattern (/learn). Distills the takeaway into .agents/rules/ or .agent/skills/ so mistakes never repeat.
---

# Skill: `/learn` — Compound Engineering Knowledge

## When to Trigger
* User invokes `/learn`, or after resolving a non-obvious bug, framework quirk, build failure, or repeated review comment.

## Step-by-Step Procedure
1. **Extract the Root Cause:** Summarize in 2–3 sentences *what went wrong*, *why it happened*, and *the exact invariant or procedure that prevents it*.
2. **Classify the Artifact:**
   * **Always-on or file-scoped constraint (short invariant)** -> Add or update a rule in `.agents/rules/<rule-name>.md` with appropriate YAML frontmatter (`glob`, `model_decision`, or `manual`).
   * **Repeatable multi-step workflow** -> Create or update `.agent/skills/<skill-name>/SKILL.md`.
   * **Core architectural decision** -> Append an Architecture Decision Record (ADR) note to `docs/ARCHITECTURE.md`.
3. **Keep Context Lean:** Never bloat `AGENTS.md` with niche edge cases—register new rules/skills in `workflow.manifest.json` and `WORKFLOW.md`'s Modular Routing Table instead.
4. **Confirm with User:** Show the concise diff of the new rule or skill before saving.
