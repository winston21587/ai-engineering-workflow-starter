---
name: learn-and-compound
description: Use after fixing a tricky bug, resolving an architectural edge case, or establishing a reusable pattern (/learn). Distills the takeaway into .agents/rules/learned-invariants.md or .agent/skills/ so mistakes never repeat.
---

# Skill: `/learn` — Compound Engineering Knowledge

## When to Trigger
* User invokes `/learn`, or after resolving a non-obvious bug, framework quirk, build failure, or repeated review comment.

## Step-by-Step Procedure
1. **Extract the Root Cause:** Summarize in 2–3 sentences *what went wrong*, *why it happened*, and *the exact invariant or check that prevents it*.
2. **Classify the Artifact (Anti-Bloat Rule):**
   * **Project gotcha or regression fix (default)** -> Append a 3-line entry to `.agents/rules/learned-invariants.md`.
   * **File-scoped structural constraint** -> Update or add a `glob`-scoped rule in `.agents/rules/<rule-name>.md`.
   * **Repeatable multi-step workflow (3+ occurrences)** -> Graduate into `.agent/skills/<skill-name>/SKILL.md`.
   * **Core architectural decision** -> Append an Architecture Decision Record (ADR) note to `docs/ARCHITECTURE.md`.
3. **Keep Context Lean:** Never bloat `AGENTS.md` with niche edge cases—register any new rule or skill in `workflow.manifest.json` and `WORKFLOW.md`'s Modular Routing Table.
4. **Confirm with User:** Show the concise diff before saving.
