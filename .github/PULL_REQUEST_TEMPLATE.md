## Summary
<!-- Briefly describe what this PR implements or fixes -->

* **Linked Spec / Plan:** `SPEC.md` / `implementation_plan.md`
* **Owned Scope (Modules/Files Touched):**

---

## Independent `@verifier` Zero-Trust Checklist
- [ ] Matches acceptance criteria in `SPEC.md` and `implementation_plan.md`
- [ ] Typecheck, lint, and test suite pass cleanly
- [ ] **Hexagonal Boundaries:** No cross-module deep imports (only `src/modules/<domain>/index.ts`); `domain/` has zero framework/ORM/SDK imports
- [ ] **Reliability:** Mutating endpoints/consumers enforce `idempotency_key`, transactional outbox (if emitting events), and propagate `correlation_id`
- [ ] **Security (`vibesec` / `trail-of-bits-audit`):** Zero hardcoded secrets, strict boundary schema validation, server-side auth/RBAC/tenant isolation, parameterized queries only
- [ ] **UI Vibe Check (built-in `browser` subagent):** Screenshots/recordings verified across default, loading, empty, error, and mobile states (if UI changed)
- [ ] **Compound Knowledge (`/learn`):** Any recurring lesson captured in `.agents/rules/` or `.agent/skills/`
