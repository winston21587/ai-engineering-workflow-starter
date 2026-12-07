# implementation_plan.md — Worked Example: Idempotent Order Refund

> **Status:** `APPROVED`

## 1. Summary of Changes
Implements the `SPEC.md` idempotent refund flow across `orders` (command + outbox) and `billing` (async consumer), with locked public contracts in `src/modules/orders/index.ts`.

## 2. Locked Contracts (Create/Verify First)
* `src/modules/orders/index.ts` — Export `OrderRefundDto`, `OrderRefundedEvent`, and `ORDER_REFUNDED_TOPIC`.

## 3. File Change Manifest & Swarm Partitioning

| Worker / Track | Owned Files (Write Scope) | Read-Only Context | Verification Command |
| :--- | :--- | :--- | :--- |
| Worker A (`orders`) | `src/modules/orders/domain/refund.ts`, `src/modules/orders/application/issue-refund.ts`, `src/modules/orders/infrastructure/pg-refund-repo.ts`, `src/modules/orders/api/refund-route.ts` | `SPEC.md`, `src/modules/orders/index.ts` | `pnpm typecheck && pnpm test -- orders && node scripts/check-boundaries.mjs` |
| Worker B (`billing`) | `src/modules/billing/application/on-order-refunded.ts`, `src/modules/billing/infrastructure/stripe-refund-adapter.ts` | `SPEC.md`, `src/modules/orders/index.ts` | `pnpm typecheck && pnpm test -- billing && node scripts/check-boundaries.mjs` |

## 4. Verification Plan (Isolated `@verifier`)
* [x] `pnpm typecheck` passes with 0 errors
* [x] `node scripts/check-boundaries.mjs` passes with 0 violations (pure `domain/`, barrel-only cross-module import)
* [x] Duplicate `Idempotency-Key` returns original refund without creating a second outbox row
* [x] Non-admin and cross-tenant `orderId` requests fail closed (`403` / `404`)
