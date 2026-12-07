# SPEC.md — Worked Example: Idempotent Order Refund Endpoint

> **Example Artifact:** Demonstrates a completed Phase 2 (`/grill-me`) output for a small cross-module SaaS feature (`orders` + `billing`).

## 1. Problem & Goal
* **Objective:** Allow support admins to issue full or partial refunds on paid orders without risking duplicate charges/refunds on network retries.
* **Success Criteria:**
  1. `POST /api/orders/:orderId/refunds` validates input, enforces admin RBAC + tenant isolation, and returns `201 Created` (or cached `200 OK` on duplicate `idempotency_key`).
  2. Refund state change and `OrderRefunded` outbox event commit in a single PostgreSQL transaction.
  3. Zero cross-module deep imports between `orders` and `billing`.

## 2. Target Architecture & Stack
* **Application Type:** B2B SaaS Web App (TypeScript + Fastify + PostgreSQL + Redis)
* **Bounded Contexts (Modules):**
  * `src/modules/orders/` — Owns `Order` aggregate, refund eligibility rules, and `OrderRefunded` outbox event.
  * `src/modules/billing/` — Consumes `OrderRefunded` event and calls payment gateway refund API idempotently.
* **Scaling Phase:** Phase 2 (PostgreSQL + Redis idempotency + Transactional Outbox)

## 3. Functional Requirements & User Flows
1. Admin clicks **Issue Refund** with `amountCents`, `reason`, and client-generated `Idempotency-Key` header.
2. `orders` verifies `order.orgId === session.orgId`, `session.role === 'ADMIN'`, and `amountCents <= order.refundableAmountCents`.
3. `orders` persists `Refund` + `OrderRefunded` outbox row in one DB transaction and returns the refund receipt.
4. Background relay delivers `OrderRefunded` to `billing`, which executes the gateway refund using `refundId` as gateway idempotency key.

## 4. Public Contracts, Schemas & Events
* **Exposed `index.ts` Interfaces:** `src/modules/orders/index.ts` exports `OrderRefundedEvent` and `OrderRefundDto`.
* **API Schema (Zod):** `{ amountCents: z.number().int().positive(), reason: z.string().min(3).max(200) }` + required `Idempotency-Key` UUID header.
* **Domain Event (Outbox):** `OrderRefunded { eventId, correlationId, orgId, orderId, refundId, amountCents, occurredAt }`.

## 5. Security, Idempotency & Edge Cases
* **Auth / RBAC / Tenant Isolation:** Derive `userId`, `orgId`, and `role` strictly from verified session middleware; reject non-admins with `403`.
* **Idempotency Keys Required On:** `POST /api/orders/:orderId/refunds` (unique constraint on `(org_id, idempotency_key)`) and `billing` consumer (`processed_events` table).
* **Failure Modes:** Exceeding refundable balance -> `409 Conflict`; gateway timeout -> outbox retry with exponential backoff, never double-refunds.

## 6. Out of Scope
* Customer self-serve refunds, multi-currency FX conversion, and PDF credit notes.
