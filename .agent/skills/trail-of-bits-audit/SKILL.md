---
name: trail-of-bits-audit
description: Use ONLY for deep, pre-release threat modeling, cross-endpoint IDOR and business-logic invariant audits, cryptographic review, and static analysis runs (Semgrep/CodeQL/dependency audits) delegated to security-auditor. Do NOT use for quick inline coding guardrails while writing individual handlers (use vibesec instead).
---

# Skill: Trail of Bits-Style Security Audit

## When to Trigger
* Before shipping authentication, billing, multi-tenant APIs, webhooks, cryptography, or high-risk production releases.

## Step-by-Step Audit Procedure
1. **Attack Surface & Threat Model:** Enumerate all trust boundaries (public routes, authenticated endpoints, webhooks, background queues, external APIs, file uploads).
2. **Access Control & Business Logic Invariants:**
   * Check every endpoint for Broken Object Level Authorization (IDOR) and cross-tenant data leaks.
   * Verify state transitions (e.g., order paid -> shipped, refund limits, race conditions on concurrent requests without idempotency locks).
3. **Data Integrity & Cryptography:**
   * Verify webhook signatures (constant-time comparison), secure password hashing (Argon2id/bcrypt), short-lived tokens, and secure cookie flags (`HttpOnly`, `Secure`, `SameSite`).
4. **Static Analysis & Dependency Hygiene:**
   * Run available linters/scanners (e.g., Semgrep, CodeQL, `npm audit`, `pip-audit`, `gitleaks`).
   * Flag dangerous sinks (`eval`, raw SQL, shell exec, SSRF-prone URL fetches, unsafe deserialization).
5. **Structured Audit Report:** Output findings with Severity (`Critical/High/Medium/Low`), Location, Proof-of-Concept scenario, and exact Remediation.
