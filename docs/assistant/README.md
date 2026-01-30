# Assistant MVP

The Assistant feature provides a chat-driven experience for business users to explore KPIs, trends, and tables without writing SQL. The Nuxt server API validates requests, plans actions via an LLM adapter, and executes those actions through a data client that will later be backed by gRPC.

## Key principles
- No SQL generated or executed in Nuxt.
- LLM output is constrained to a fixed action whitelist.
- All request, plan, and response payloads are validated with zod.
- Tenant and scope enforcement is enforced server-side (stubbed for now).
- Fake LLM + mock data client enable local development with no external services.

## Data flow
1. UI sends `POST /api/assistant/query` with user query, filters, and conversation state.
2. Planner calls the configured LLM adapter and validates the plan schema.
3. Executor calls the data client for each action in the plan.
4. Renderer builds a deterministic response and widgets for the UI.

## Local development
1. Copy `.env.example` to `.env`.
2. Run `pnpm install`.
3. Run `pnpm dev` and open `http://localhost:3000/assistant`.

## Switching to real services
- LLM: set `NUXT_ASSISTANT_LLM_PROVIDER=openai` and provide `NUXT_ASSISTANT_OPENAI_API_KEY`.
- Data: set `NUXT_ASSISTANT_DATA_CLIENT=grpc` and implement the gRPC adapter in `server/assistant/data/grpc.ts`.

## Files to know
- Server entry: `server/api/assistant/query.post.ts`
- Planner: `server/assistant/planner.ts`
- Executor: `server/assistant/executor.ts`
- Renderer: `server/assistant/render.ts`
- Data client interface: `server/assistant/data/index.ts`
- LLM adapter interface: `server/assistant/llm/index.ts`
