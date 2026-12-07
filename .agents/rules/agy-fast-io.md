---
trigger: model_decision
description: Apply whenever reading files, searching the repository, or running tests to minimize latency and token quota burn.
---

# Rule: `agy-fast-io` Context & I/O Hygiene

1. **Exclude Noise Directories:** Never read, glob, or search inside `node_modules/`, `.git/`, `dist/`, `build/`, `.next/`, `coverage/`, `__pycache__/`, or giant lockfiles (`pnpm-lock.yaml`, `package-lock.json`).
2. **Targeted Reads Over Full Scans:** Search with narrow file patterns first, then read only the exact files or line ranges required.
3. **Progressive Disclosure:** Read only the `SKILL.md` or rule files relevant to the current phase—do not preload the entire `.agent/` directory into context.
4. **Scoped Iteration Loops:** Run targeted module tests and typechecks during development; reserve full workspace test suites for final `@verifier` checks.
5. **Fresh Thread Handoffs:** After `/grill-me` and `/plan` lock `SPEC.md` and `implementation_plan.md`, recommend starting a clean thread for `/goal` or `/swarm`.
