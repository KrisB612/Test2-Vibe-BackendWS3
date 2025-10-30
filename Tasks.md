# Tasks — Frontend + Backend Implementation (ORM + SQLite3)

This file lists step-by-step tasks to complete a full-stack implementation for the project using an ORM and SQLite3 as the database. The plan assumes a Node.js + TypeScript backend using Prisma ORM with SQLite, and a TypeScript React frontend (Vite) that communicates with the backend via a REST API. No automated tests will be added (per request).

Each major task includes subtasks and acceptance criteria.

---

## High-level goals

- Implement a small backend service (Node + TypeScript + Express or Fastify) that stores transactions in a SQLite database via Prisma ORM.
- Implement API endpoints for CRUD on transactions, filtering, and CSV export.
- Implement minimal auth or a safe dev-mode mechanism (optional, but recommended to protect admin endpoints).
- Update frontend to call the backend endpoints and replace local-storage persistence with the backend.
- Keep the project runnable locally with simple commands; provide migration and seed steps.

---

## Assumptions & choices

- ORM: Prisma (works well with SQLite and TypeScript). Alternatives: TypeORM, Objection.js + Knex.
- DB: SQLite3 (file-based, good for small apps and local dev).
- Backend: Node 18+, TypeScript, Express (simple & familiar). You can swap Express for Fastify if preferred.
- No tests (explicitly omitted).

---

## Task list (ordered)

### 1) Backend: scaffold project

- [ ] 1.1 Create a new backend folder (e.g. `backend/`) or add server files at project root.
  - Create `package.json` for backend (if separate), TypeScript config, and entry file `src/server.ts`.
  - Install dependencies (example): `express`, `prisma`, `@prisma/client`, `ts-node-dev`, `typescript`, `zod` (optional), `cors`, `dotenv`.

- [ ] 1.2 Add basic Express server:
  - Bind to port (e.g., 4000), enable JSON body parsing, CORS for frontend origin, and error handling middleware.

Acceptance criteria:
- Running `npm run dev` in backend runs server and returns HTTP 200 at `/`.

Notes:
- If you prefer a monorepo, add scripts under root `package.json` to start the backend (example `dev:server`).


### 2) ORM + SQLite setup (Prisma)

- [ ] 2.1 Install Prisma CLI and client.
  - `npm install prisma --save-dev` and `npm install @prisma/client` (or add to backend `package.json`).

- [ ] 2.2 Initialize Prisma and set SQLite datasource in `prisma/schema.prisma`:
  - datasource db {
  -   provider = "sqlite"
  -   url = "file:./dev.db"
  - }

- [ ] 2.3 Define schema models (example `Transaction`):

  model Transaction {
    id        String   @id @default(cuid())
    type      String
    amount    Float
    category  String
    description String?
    date      DateTime
    createdAt DateTime @default(now())
  }

- [ ] 2.4 Run `npx prisma migrate dev --name init` to create `dev.db` and generate client.

- [ ] 2.5 Add a small `seed.ts` (optional) to create sample transactions.

Acceptance criteria:
- `npx prisma studio` opens and shows the `Transaction` table (or `prisma migrate` succeeded and `dev.db` exists).


### 3) Backend API endpoints

- [ ] 3.1 Implement CRUD endpoints for transactions (REST):
  - GET `/api/transactions` — list with optional query params: `from`, `to`, `category`, `type`.
  - GET `/api/transactions/:id` — get details.
  - POST `/api/transactions` — create (body: type, amount, category, description, date).
  - PUT `/api/transactions/:id` — update.
  - DELETE `/api/transactions/:id` — delete.

- [ ] 3.2 Implement CSV export endpoint:
  - GET `/api/transactions/export?from=...&to=...` returns `text/csv` of filtered transactions.

- [ ] 3.3 Implement pagination (optional): add `page`/`limit` params or `cursor`.

- [ ] 3.4 Add simple validation (e.g., Zod or manual checks) for create/update payloads.

Acceptance criteria:
- CRUD endpoints use Prisma client to persist and retrieve data from `dev.db`.
- Export endpoint returns a CSV stream with correct columns.


### 4) Backend: small policies and middleware

- [ ] 4.1 Add CORS middleware configured for frontend origin (e.g., `http://localhost:5173`).
- [ ] 4.2 Add request logging middleware (morgan/simple logger).
- [ ] 4.3 Add centralized error handler to map thrown errors to HTTP responses.
- [ ] 4.4 (Optional) Add dev-mode auth or an API key check for destructive endpoints.

Acceptance criteria:
- CORS is active and frontend can call the API from the local dev server.


### 5) Frontend: adjust data layer to use backend

- [ ] 5.1 Add API client helper (e.g., `src/lib/api.ts`) with fetch wrappers.
- [ ] 5.2 Replace local-storage load/save functions in `src/lib/storage.ts` to call REST endpoints (or provide alternative functions that call API when a backend is enabled).
- [ ] 5.3 Use React Query for server state (you already have `@tanstack/react-query`) to fetch transactions, mutate (create/update/delete), and invalidate queries.

Acceptance criteria:
- Frontend displays transactions fetched from the backend instead of localStorage.
- Creating/editing/deleting a transaction in the UI calls backend and the UI updates accordingly.


### 6) Frontend: forms and validations

- [ ] 6.1 Use existing `TransactionForm` but change submit handler to call backend POST/PUT via API client.
- [ ] 6.2 Add client-side validation (matching backend) before submit (e.g., required fields, number ranges).

Acceptance criteria:
- The form submits, backend stores the transaction, and frontend updates the list.


### 7) Frontend: filters, export, charts integration

- [ ] 7.1 Wire `FilterBar` to call backend with date range and category filters (either via query params or dedicated endpoints).
- [ ] 7.2 Implement export button to call `/api/transactions/export` and trigger file download.
- [ ] 7.3 Ensure `MonthlyChart` receives server-provided transaction data.

Acceptance criteria:
- Filtering updates results from server.
- Export downloads a CSV with the expected rows.


### 8) Migrations, seeds and environment

- [ ] 8.1 Add Prisma migration scripts in `package.json` (for backend):
  - `prisma:migrate` -> `prisma migrate dev --name init` (or subsequent migrations)
  - `prisma:seed` -> `ts-node ./prisma/seed.ts`

- [ ] 8.2 Add `.env` handling for database URL (e.g., `DATABASE_URL="file:./dev.db"`) and port config.

Acceptance criteria:
- New dev machines can run `npm run prisma:migrate` and `npm run prisma:seed` (if seed provided) to get working DB.


### 9) Documentation & scripts

- [ ] 9.1 Add quick-run scripts to `package.json` (backend):
  - `dev` - start dev server (ts-node-dev)
  - `build` - compile TypeScript
  - `start` - run compiled JS
  - `prisma:migrate` & `prisma:seed`

- [ ] 9.2 Update root `README.md` with backend run instructions and an explanation how to switch frontend to backend mode.

Acceptance criteria:
- README contains clear steps to bootstrap and run both frontend and backend locally.


### 10) Security & operational notes

- [ ] 10.1 Do not commit the `dev.db` to git. Add `prisma/dev.db` (or backend `dev.db`) to `.gitignore`.
- [ ] 10.2 Ensure the seed data (if any) contains no secrets.
- [ ] 10.3 For production, replace SQLite with a server DB (Postgres/MySQL) and update Prisma datasource.

Acceptance criteria:
- `dev.db` is ignored and not present in repo.


---

## Recommended file layout (backend)

```
backend/
├── package.json
├── tsconfig.json
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── server.ts
│   ├── routes/
│   │   └── transactions.ts
│   ├── controllers/
│   ├── services/
│   └── lib/
└── .env
```

## API contract (example)

- GET /api/transactions?from=YYYY-MM-DD&to=YYYY-MM-DD&category=&type=
  - returns: [{id, type, amount, category, description, date, createdAt}]

- POST /api/transactions
  - body: { type: 'income'|'expense', amount: number, category: string, description?: string, date: ISODate }
  - returns created resource

- PUT /api/transactions/:id
  - body: same as POST
  - returns updated resource

- DELETE /api/transactions/:id
  - returns 204 on success

- GET /api/transactions/export?from=&to=&category=
  - returns `text/csv` attachment


## Implementation notes and tips

- Prisma generates a typed client. Use the client in your controllers: `const transactions = await prisma.transaction.findMany({ where, orderBy: { date: 'desc' }});`.
- Use `zod` to define shared schemas used in both backend validation and (optionally) frontend form validation.
- Use React Query on the frontend for cache invalidation and optimistic updates.
- Use streaming or `res.attachment()` to return CSVs from Express.
- Keep a feature-flag / environment variable (e.g. `REACT_APP_USE_BACKEND=true`) so you can keep local-storage fallback for quick dev if needed.


## Quick-run summary (developer)

Backend (example):

```bash
cd backend
npm install
# set DATABASE_URL in .env : DATABASE_URL="file:./dev.db"
npx prisma migrate dev --name init
npx prisma generate
npm run dev
```

Frontend (example):

```bash
# root
npm install
npm run dev
# Ensure frontend points to backend (e.g., via env REACT_APP_API_URL=http://localhost:4000)
```

No tests will be added as requested.

---

## Estimates (rough)

- Backend scaffold & Prisma schema: 2–4 hours
- CRUD endpoints + CSV: 3–6 hours
- Frontend integration (React Query + forms): 3–6 hours
- Misc (docs, scripts, seed): 1–2 hours

Total rough estimate: 9–18 hours depending on thoroughness and environment setup.

---

If you want, I can now implement the first backend skeleton and Prisma schema directly (create files, add package.json scripts, and run `prisma init` commands are manual). Tell me which of the following you want me to do next:

- A) Create backend skeleton files and Prisma schema in the repo (I will add code files but I won't run migrations here).
- B) Generate only a minimal `backend/README.md` and leave implementation to you.
- C) Implement the full backend code (controllers/routes) now (I will create files but cannot run servers from here). 

Pick A, B, or C (or give another instruction).