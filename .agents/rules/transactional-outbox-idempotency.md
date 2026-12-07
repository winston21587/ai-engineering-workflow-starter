---
trigger: model_decision
description: Apply when implementing mutating endpoints, payments, database transactions, background workers, or cross-module events.
---

# Rule: Transactional Outbox, Idempotency & Observability

1. **Transactional Outbox:** When a state mutation must trigger a downstream module or external side effect, write the domain state change and the outgoing event record inside the **same database transaction**. Publish asynchronously via an outbox relay.
2. **Idempotent Mutations:** Every mutating API endpoint and async event consumer must accept and enforce an `idempotency_key` (via Redis or a unique database constraint) so retries never duplicate orders, charges, or records.
3. **End-to-End `correlation_id`:** Generate or accept a `correlation_id` at the API edge and propagate it into structured logs, domain events, and background jobs.
