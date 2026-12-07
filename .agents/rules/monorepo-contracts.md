---
trigger: glob
globs:
  - "packages/contracts/**/*"
  - "src/modules/*/index.ts"
description: Enforces compile-time contract stability before parallel /swarm execution.
---

# Rule: Strongly Typed Monorepo & Public Contracts

1. **Lock Before Fan-Out:** Shared DTOs, Zod/Pydantic schemas, OpenAPI/Protobuf definitions, and `index.ts` exports must be finalized by `orchestrator-neon` before `/swarm` workers begin.
2. **Explicit Types Only:** All exported contract functions and events must declare explicit input/output types and error shapes—no implicit `any` or untyped dictionaries.
3. **No Silent Breaking Changes:** A `/swarm` worker must never alter a locked contract unilaterally; propose contract changes to the Orchestrator so all dependent workers stay synchronized.
