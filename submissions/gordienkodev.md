# Team Project Interview — Submission (`gordienkodev`)

## Team Members

- **Candidate:** Pavel Gordienko ([gordienkodev](https://github.com/gordienkodev))
- **Teammate:** Mansur ([mpshenov](https://github.com/mpshenov))

## About the Application

FactoryFlow is a production scheduling app for small workshops. It lets teams manage machines and production orders, schedule operations and downtime, and see when each machine is in use on a daily timeline. The app checks for scheduling conflicts before saving operations and downtime.

FactoryFlow uses TypeScript and Vite on the frontend, Node.js and Express on the backend, and Prisma with PostgreSQL for data storage.

## Personal Contributions (`gordienkodev`)

- Set up the Express backend, integrated Prisma with PostgreSQL, and added database migrations.
- Implemented REST endpoints for machines, orders, operations, downtime, and the daily schedule. Documented the API with OpenAPI and Swagger UI.
- Implemented scheduling conflict checks and moved the calculation of scheduled totals for orders to PostgreSQL.
- Built the machine and order lists and creation forms, as well as the scheduling dialog and forms for adding operations and downtime.
- Configured Vitest for the backend and set up and fixed the backend build and packaging for Vercel.

## Links

- **Live deployment:** [FactoryFlow](https://factoryflow-sable.vercel.app/)
- **Repository:** [GitHub repository](https://github.com/gordienkodev/factoryflow)
- **Task board:** [GitHub Projects board](https://github.com/users/gordienkodev/projects/5)
- **Interview recording (as candidate):** [youtube link](https://youtu.be/syb6gtBPh8g)

## Video Timestamps

- `00:00` - Self-introduction & project overview
- `00:54` - About project
- `06:30` - Team workflow, Architecture & code organization
- `08:02 ` - Project Q&A
- `13:33` - Live coding (validateInterval)
