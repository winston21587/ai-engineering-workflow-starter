---
trigger: glob
globs:
  - "src/modules/**/*"
description: Enforces Modular Monolith domain-first layout, index.ts barrel imports, and pure Hexagonal Core domain rules.
---

# Rule: Hexagonal & Module Boundaries

1. **Standard Module Structure:** Every domain module in `src/modules/<domain>/` must separate:
   * `domain/` — Pure entities, value objects, domain errors, and repository interfaces.
   * `application/` — Use cases, command/query handlers, and orchestration logic.
   * `infrastructure/` — Database repositories, ORM models, external HTTP/SDK adapters.
   * `api/` — HTTP controllers/routes, DTO validation schemas, request/response mappers.
   * `index.ts` — The module's sole public contract.
2. **Strict Barrel Import Rule:** Code outside `src/modules/<domain>/` may **ONLY** import from `src/modules/<domain>/index.ts`. Deep imports into another module's `domain/`, `application/`, `infrastructure/`, or `api/` are strictly forbidden.
3. **Database Isolation:** Module A must never directly query or join tables owned by Module B. Exchange data via public module interfaces or domain events.
4. **Zero-Dependency Domain:** `domain/` files must contain **zero** imports from HTTP frameworks (Express/Fastify/Next/FastAPI), ORMs (Prisma/Drizzle/SQLAlchemy), or cloud SDKs.
