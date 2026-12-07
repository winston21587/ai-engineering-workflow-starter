# GitHub Copilot Repository Instructions

This repository is an executable modular AI engineering workflow.
Before proposing or editing code:
1. Read `AGENTS.md` (single source of truth for workspace constitution, architecture, security, and `agy-fast-io` rules).
2. Read `WORKFLOW.md` to match the user's request to the right workflow phase.
3. Load only the relevant files from `.agents/agents/`, `.agents/rules/`, and `.agent/skills/<name>/SKILL.md` indexed in `workflow.manifest.json`.
4. Enforce Hexagonal Core boundaries (`src/modules/<domain>/index.ts` barrel imports only, zero framework/ORM imports in `domain/`), isolated subagent verification, and all non-negotiable security checks in `AGENTS.md`.
