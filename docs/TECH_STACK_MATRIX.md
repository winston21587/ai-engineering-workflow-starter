# Tech Stack Selection Matrix

A reference guide for selecting the right tech stack and architecture pattern per application type, optimized for **Gemini 4 Neon Orchestrator + `/swarm`** workflows.

---

## 1. Application-to-Stack Matrix

| Application Type | Frontend | Backend / Runtime | Database / Storage | Architecture Pattern | Key Priorities |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Simple Portfolio / Landing Page** | Astro or Next.js (Static/SSG) + Tailwind CSS | Serverless Functions (only for forms) | None / Headless CMS (Sanity, Contentful) | Static Site (JAMstack) | Sub-second load time, SEO, zero server maintenance |
| **Offline-First POS App** | React / Next.js PWA or Tauri / Electron | Node.js (Fastify/NestJS) or Go | Local: SQLite / IndexedDB (RxDB / PowerSync) + Cloud: PostgreSQL | Local-First + Sync Engine + Event Sourcing | Offline resilience, conflict-free sync, idempotent receipts, thermal printer/hardware IPC |
| **B2B / B2C SaaS Web App** | Next.js (App Router) or Vite + React + Tailwind | TypeScript (NestJS / Fastify / tRPC) or Python (FastAPI) | PostgreSQL + Redis | Modular Monolith + Hexagonal Core | Fast iteration, strict tenant isolation, RBAC, billing webhooks |
| **Real-Time / Collaborative App** | React / SolidJS + WebSockets | Node.js / Go / Elixir (Phoenix) | PostgreSQL + Redis Pub/Sub (or CRDT store like Yjs) | Event-Driven + Stateful Edge / WebSocket Gateway | Low latency, presence tracking, optimistic UI updates |
| **AI-Native / Agentic App** | Next.js + Streaming UI (Vercel AI SDK) | Python (FastAPI) or TypeScript (Node/Hono) | PostgreSQL (`pgvector`) + Redis + Object Storage (S3/R2) | Async Pipeline + Orchestrator/Worker Queue | Streaming responses, token/cost telemetry, evals, durable retries |
| **Cross-Platform Mobile App** | React Native (Expo) or Flutter | TypeScript (Fastify/Hono) or Go | PostgreSQL + Local SQLite cache | BFF (Backend for Frontend) + Modular Monolith | Smooth 60fps UI, offline caching, push notifications |

---

## 2. Why Strongly Typed Monorepos Win with Neon + `/swarm`
Regardless of the stack you choose, prefer a **strongly typed monorepo** (e.g., Turborepo / `pnpm` workspaces for TypeScript, or OpenAPI/Protobuf codegen across Python/Go + TypeScript):

* **Compile-Time Contract Enforcement:** When Neon Orchestrator locks shared types, Zod schemas, or OpenAPI specs in `packages/contracts`, `/swarm` workers building frontend and backend in parallel cannot silently drift out of sync.
* **Fast Deterministic Verification:** Static type checkers (`tsc --noEmit`, `mypy`, `go vet`) give `@verifier` agents instant, unambiguous pass/fail feedback before running slower integration tests.
* **Clean File Ownership:** Monorepo packages (`apps/web`, `apps/api`, `packages/contracts`, `packages/ui`) map 1-to-1 to `/swarm` worker write scopes, eliminating merge conflicts.

---

## 3. Default Decision Rules
1. **Default to PostgreSQL** unless you have a proven reason to add a specialized store.
2. **Default to a Modular Monolith** before splitting into microservices.
3. **Choose Boring, Well-Documented Tools** for core infrastructure (auth, payments, queues) so AI agents generate idiomatic, bug-free code on the first pass.
