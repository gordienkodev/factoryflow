# FactoryFlow

FactoryFlow is a production scheduling app for small workshops. It helps teams manage machines and orders, schedule operations and downtime, and see when each machine is in use.

[Live demo](https://factoryflow-sable.vercel.app/)
[Task board](https://github.com/users/gordienkodev/projects/5)
[GitHub repository](https://github.com/gordienkodev/factoryflow)

## Features

- Manage machines and mark them as active or inactive.
- Create and manage production orders.
- Schedule operations and machine downtime on a timeline.
- Check for scheduling conflicts when saving operations and downtime.

The app opens on the **About** page, which introduces the project and the team.

## Team

| Team member | Contribution |
| --- | --- |
| Pavel | REST API, Prisma integration, and scheduling conflict checks |
| Mansur | Frontend pages, schedule timeline, and API client |

## Tech Stack

- **Frontend** — TypeScript and Vite
- **Backend** — Node.js, Express, and TypeScript
- **Database** — PostgreSQL and Prisma
- **Testing** — Vitest
- **API documentation** — OpenAPI and Swagger UI

## Running Locally

You need Node.js, npm, and a PostgreSQL connection string to use the database-backed features.

### Backend

Create `backend/.env` from [`backend/.env.example`](backend/.env.example) and set `DATABASE_URL` to your PostgreSQL connection string.

Run these commands from the repository root:

```bash
cd backend
npm ci
npx prisma generate --config prisma7.config.ts
npx prisma migrate deploy --config prisma7.config.ts
npm run dev
```

The API runs at `http://localhost:3000/api`. Check [the health endpoint](http://localhost:3000/api/health) to verify that the server is running.

### Frontend

In a second terminal, run these commands from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

Open [FactoryFlow](http://localhost:5173). The Vite dev server forwards `/api` requests to the local backend.

## Running Tests

Run the frontend unit tests from the repository root after installing the frontend dependencies:

```bash
npm --prefix frontend test -- --run
```

The tests cover time conversion, duration calculations, and the position and width of items on the schedule timeline.

## API Documentation

With the backend running, open [Swagger UI](http://localhost:3000/api/docs/) to explore the API and try requests.

## Deployment

The frontend is a single-page application. The hosting must serve `index.html` for any unknown path, otherwise a direct visit or a page refresh at a route like `/schedule` returns a host-level 404.

On Vercel this is configured with a rewrite:

    { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for branch naming, commit conventions, and the pull request workflow.