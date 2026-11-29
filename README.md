# DD — All Opportunities In One

A web platform where students discover **internships, jobs, scholarships, volunteer work, and competitions** in one place.

> Capstone project — IDT 

---

## Tech stack

| Layer    | Technology                                      |
| -------- | ----------------------------------------------- |
| Frontend | React (Vite) · axios · lucide-react             |
| Backend  | Node.js · Express · sequelize · jsonwebtoken    |
| Database | PostgreSQL 15+                                  |

## Repository layout


```
.
.
├── backend/                    # Node.js + Express 5 API
│   ├── src/
│   │   ├── index.js            # Server entry point
│   │   ├── api/
│   │   │   └── client.js       # Axios API client
│   │   ├── config/             # Database configuration
│   │   ├── db/                 # Sequelize database connection
│   │   ├── migrations/         # Database migrations
│   │   ├── routes/             # API routes
│   │   ├── controllers/        # Request handlers and business logic
│   │   ├── models/             # Database models and queries
│   │   ├── seeders/            # Sample database records
│   │   ├── middleware/         # Authentication and error handling
│   │   └── utils/              # Shared utility functions
│   ├── scripts/                # Backend utility scripts
│   └── tests/                  # Backend tests
│
├── frontend/                   # React 19 + Vite application
│   └── src/
│       ├── context/            # Authentication context
│       ├── pages/              # Application pages
│       └── components/         # Reusable UI components
│
├── db/                         # Database reference files
│   ├── schema.sql              # Database schema
│   └── seed.sql                # Initial seed data
│
├── docs/                       # Project documentation
│
├── .env.example                # Environment variable template
├── .gitignore
├── README.md                   # Project documentation
└── LICENSE

```

## Getting started

### Prerequisites

- **Node.js** 20+
- **PostgreSQL** 15+
- **npm**

### 1. Clone and install

```bash
git clone https://github.com/so-dawg/Aukas.git
cd DD
cp .env.example .env   # then edit values
```

Backend (Express 5):

```bash
cd backend
npm install
npm run dev                 # http://localhost:3000
# GET /api/health → { status: 'ok', db: 'connected' }
```

Frontend (React 19 + Vite):

```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

Database schema and seed data land in 
# Arch Linux

```bash
sudo pacman -S postgresql
sudo -u postgres initdb -D /var/lib/postgres/data
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Create database and user
sudo -u postgres createuser opportunities -P   # password: changeme
sudo -u postgres createdb opportunities_hub -O opportunities
```
## Team

| Member             | Role                     |
| ------             |--------------------------|
| Keav sokhamuny     | Backend                  |
| Chheng songheng    | Frontend & UX            |
| Kun pisal          | Database                 |
| Mey chansopheaktra | docs                     | 
| Nutt sotheatireach | set up                   |
## Course coverage

Backend Development · Database Administration · Software Engineering · Automata · Human-Computer Interaction · Research Methodology

## Documentation

- [`docs/proposal.md`](./docs/proposal.md) — project proposal (problem, objectives, scope, success criteria)
- [`docs/decisions/0001-tech-stack.md`](./docs/decisions/0001-tech-stack.md) — ADR for the React · Node · PostgreSQL stack
- [`docs/data-model/entities.md`](./docs/data-model/entities.md) — 10 entities, status state machine
- [`docs/research/competitor-analysis.md`](./docs/research/competitor-analysis.md) — Cambodian opportunity-platform landscape
- [`docs/opportunities_workflow.pdf`](./docs/opportunities_workflow.pdf) — full 7-week workflow plan
- [`docs/`](./docs) — UML diagrams, API spec, and further notes as they land

## Workflow

All work is tracked as **GitHub Issues** under weekly milestones (Week 1 → Week 7). Before starting a task, check or open an issue, then reference it in commits (`fix: validate email (#7)`) and close it via the PR (`Closes #7`).

## License

See [LICENSE](./LICENSE).
