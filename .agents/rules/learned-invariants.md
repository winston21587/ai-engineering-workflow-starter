---
trigger: model_decision
description: Project-specific learned invariants and regression rules distilled via /learn. Read before implementing changes in modules with prior regressions or gotchas.
---

# Rule: Learned Invariants (Project Compounding Memory)

Append concise, battle-tested invariants here via `.agent/skills/learn-and-compound/SKILL.md` (`/learn`) instead of bloating `AGENTS.md` or scattering one-off rule files.

## Entry Format
* **`[YYYY-MM-DD] <area/module>` — <Invariant in 1 sentence>**
  * **Root Cause:** <What failed previously>
  * **Guardrail / Check:** <Exact rule or command that prevents recurrence>

## Graduation Rule
* Keep one-off gotchas and regression fixes in this file.
* Only promote an entry into a standalone `.agent/skills/<name>/SKILL.md` when the same multi-step workflow repeats **3+ times**.

---

## Recorded Invariants
*(None yet — populate via `/learn` as this project evolves.)*
