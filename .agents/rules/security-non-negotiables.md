---
trigger: always_on
description: Mandatory two-layer security invariants for workspace tools, secrets, validation, auth, and safe queries.
---

# Rule: Non-Negotiable Security Invariants

1. **Zero Hardcoded Secrets:** Never write API keys, JWT secrets, passwords, or private tokens in source code, tests, or logs. Always load from validated environment variables and document placeholders in `.env.example`.
2. **Strict Boundary Validation:** Every external input (HTTP params/body/headers, webhooks, queue payloads, CLI args) must be validated with a strict schema (e.g., Zod, Pydantic, Valibot) before reaching `application/`.
3. **Server-Side Auth & Tenant Isolation:** Derive `user_id`, `org_id`, and roles exclusively from verified server-side session/token state—never trust client-supplied identifiers for authorization.
4. **Safe Queries & Commands:** Use parameterized queries/ORM bindings exclusively. Never concatenate untrusted input into SQL, NoSQL filters, HTML, or shell commands.
5. **Workspace Hygiene:** Never execute untrusted scripts or add unvetted third-party skills/MCP servers without running `.agent/skills/skill-vault-vetting/SKILL.md` and obtaining explicit user approval.
