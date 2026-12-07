# `src/shared/` — Cross-Cutting Primitives Only

Keep this folder strictly limited to infrastructure-agnostic primitives shared across modules:
* Structured Logger (propagates `correlation_id`)
* `BaseDomainError` / `Result` types
* `EventBus` & `OutboxEvent` interfaces
* `IdempotencyStore` interface

Do **not** dump domain-specific business logic here.
