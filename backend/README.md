# Backend (Express + Prisma + SQLite)

This folder contains a minimal backend for the Vibe app using Express, Prisma ORM and SQLite.

Quick start

1. Install dependencies:

```bash
cd backend
npm install
```

2. Set environment variables (create `.env` from `.env.example`):

```bash
cp .env.example .env
```

3. Run Prisma migrate & generate client (local dev):

```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma studio
```

4. Seed (optional):

```bash
npm run prisma:seed
```

5. Start dev server:

```bash
npm run dev
```

API endpoints

- `GET /api/transactions` - list transactions (filters: `from`, `to`, `category`, `type`)
- `GET /api/transactions/:id` - get transaction
- `POST /api/transactions` - create transaction
- `PUT /api/transactions/:id` - update
- `DELETE /api/transactions/:id` - delete
- `GET /api/transactions/export/csv` - export CSV

Notes

- The project uses SQLite (`DATABASE_URL=file:./dev.db`) by default for local development. For production, update `prisma/schema.prisma` and `DATABASE_URL` to point at a production DB (Postgres/MySQL) and run migrations appropriately.
- Do not commit `dev.db`.
