---
name: vibesec
description: Use ONLY for fast, inline execution-time security guardrails while actively writing or reviewing individual routes, queries, handlers, or frontend templates. Do NOT use for deep pre-release threat modeling, cross-endpoint IDOR/business-logic audits, or static analysis runs (use trail-of-bits-audit instead).
---

# Skill: VibeSec (AI-Generated Code Security Guardrails)

## When to Trigger
* Automatically during Phase 4 (Execution) and Phase 5 (`@verifier`) whenever writing or reviewing backend routes, database access, auth logic, or frontend rendering.

## Rapid Vulnerability Checklist
1. **Injection Prevention:** Zero string-concatenated SQL, Cypher, LDAP, or shell commands. Use parameterized queries and safe subprocess argument arrays.
2. **No Trusting Client Claims:** Never read `userId`, `role`, `tenantId`, or `price` from the request body when the server owns that truth.
3. **Strict Boundary Schemas:** Reject unknown fields and coerce/validate all types at the API edge (Zod / Pydantic) before calling `application/` use cases.
4. **Safe Defaults & Headers:** Configure explicit CORS allowlists (never `*` with credentials), rate limiting on auth/mutating routes, Helmet/security headers, and CSRF protection for cookie auth.
5. **XSS & Output Encoding:** Never inject unsanitized HTML (`dangerouslySetInnerHTML`, `v-html`, raw template interpolation).
6. **Secret & Error Hygiene:** Never leak stack traces, internal SQL errors, or environment variables in API responses or logs.
