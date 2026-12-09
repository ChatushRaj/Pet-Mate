<div align="center">

# 🐾 PetMate

**A pet adoption and rescue management platform connecting rescue organisations, pet centres, volunteers and adopters.**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](#)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)](#)
[![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)](#)
[![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)](#)
[![JWT](https://img.shields.io/badge/Auth-JWT%20%2B%20bcrypt-000000?logo=jsonwebtokens&logoColor=white)](#)
[![License: All rights reserved](https://img.shields.io/badge/License-All%20rights%20reserved-red.svg)](LICENSE)

</div>

---

## ▶ Walkthrough video (1 min 42 s)

[**Watch the walkthrough**](docs/walkthrough.mp4), recorded against MySQL. It follows one pet through the system: a rescue organisation registers Mochi, a pet centre takes her in and records her adoption by a new adopter, and the admin sees the adoption in the system-wide records.

## Preview

<p align="center">
  <img src="docs/screenshots/demo.gif" alt="PetMate demo: admin signs in and opens rescue organisations, adoption records and the system overview" width="900">
</p>

## Screenshots

| Sign in | Admin dashboard |
|:---:|:---:|
| ![Sign in](docs/screenshots/login.png) | ![Admin dashboard](docs/screenshots/admin-dashboard.png) |
| **Rescue organisation dashboard** | **Pet centre dashboard** |
| ![Rescue organisation dashboard](docs/screenshots/rescue-dashboard.png) | ![Pet centre dashboard](docs/screenshots/center-dashboard.png) |
| **System overview (admin)** | **Adoption records (admin)** |
| ![System overview](docs/screenshots/admin-overview.png) | ![Adoption records](docs/screenshots/admin-adoptions.png) |

<details>
<summary>More screens: pets, volunteers, adopters, rescue organisations</summary>

| Pets (rescue org) | Volunteers (pet centre) |
|:---:|:---:|
| ![Pets](docs/screenshots/pets.png) | ![Volunteers](docs/screenshots/volunteers.png) |
| **Adopters (pet centre)** | **Rescue organisations (admin)** |
| ![Adopters](docs/screenshots/adopters.png) | ![Rescue organisations](docs/screenshots/admin-rescue-orgs.png) |

</details>

## Features

- **Role-based access** — separate dashboards for **admins**, **rescue organisations** and **pet centres**, enforced server-side with JWT and per-route role checks
- **Full CRUD** for pets, adopters, volunteers, pet centres and rescue organisations
- **Adoption workflow** — admins track and manage adoption records across the platform
- **Secure by default** — bcrypt-hashed passwords, parameterised SQL everywhere, secrets only in `.env`
- **Zero-setup demo mode** — with no database configured, the API serves built-in sample data and the UI shows a clear "Demo mode" banner; a configured but unreachable database stops the server with an error instead of silently switching to sample data

## Architecture

```mermaid
flowchart LR
    U[Browser] --> C[React 18 client<br/>React Router]
    C -- REST + JWT --> S[Express API<br/>27 routes]
    S -- mysql2 · parameterised --> D[(MySQL)]
    S -. no DB configured .-> M[In-memory<br/>demo data]
```

<details>
<summary><b>Full application flow</b> (click to expand)</summary>
<br/>

![PetMate application flowchart](docs/images/app-flowchart.png)

</details>

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18 (Create React App), React Router, Font Awesome |
| Backend | Node.js, Express |
| Database | MySQL (via `mysql2`, all queries parameterized) |
| Auth | JWT, bcrypt password hashing |

## Project structure

```
petmate/
├── client/          # React frontend
│   ├── src/
│   │   ├── api.js            # Single centralized API client (all requests go through here)
│   │   ├── login.js           # Login screen
│   │   ├── AdminDashboard.js  # Admin role dashboard
│   │   ├── RescueDashboard.js # Rescue organization role dashboard
│   │   ├── CenterDashboard.js # Pet center role dashboard
│   │   ├── Pet.js, Adopter.js, Volunteers.js, PetCentre.js, RescueOrganisation.js
│   │   │                      # Standalone CRUD screens for each entity
│   │   └── App.js             # Routes
│   └── .env.example           # REACT_APP_API_URL override (optional)
└── server/          # Express backend
    ├── server.js     # All API routes
    ├── schema.sql     # MySQL schema + seed data
    └── .env.example   # Copy to .env and fill in your local MySQL credentials
```

## Getting started (local MySQL)

### 1. Prerequisites
- Node.js 18+
- MySQL Server (running locally)

### 2. Set up the database

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS petmate"
mysql -u root -p petmate < server/schema.sql
```

This creates all tables and seeds demo data, including three login accounts (all use password `password123`):

| Username | Role | Notes |
|---|---|---|
| `admin` | admin | Full system access |
| `rescue1` | rescue_org | Manages "Happy Paws Rescue" |
| `center1` | pet_center | Manages "Austin Pet Haven" |

### 3. Configure the backend

```bash
cd server
cp .env.example .env
```

Edit `.env` and fill in your local MySQL credentials:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_local_mysql_password
DB_NAME=petmate
JWT_SECRET=<generate one - see comment in .env.example>
```

### 4. Install and run

```bash
# Terminal 1 - backend
cd server
npm install
npm start          # runs on http://localhost:9800

# Terminal 2 - frontend
cd client
npm install
npm start           # runs on http://localhost:3000
```

Open `http://localhost:3000` and log in with one of the demo accounts above.

### Running without a database

If you skip the `.env` setup entirely, the server starts in **demo mode**: the same three accounts and a small fixed dataset, nothing is saved, and every page shows a yellow "Demo mode" banner. `GET /api/health` reports `{"mode": "demo"}` or `{"mode": "mysql"}`.

If `server/.env` *does* configure a database but MySQL can't be reached (not running, wrong password, schema not loaded), the server prints the reason and exits rather than quietly falling back to sample data. The `.env` file is always read from the `server/` folder, so it doesn't matter which directory you start the server from.

## Security notes

- No credentials are hardcoded anywhere in this codebase — everything sensitive comes from `server/.env`, which is git-ignored and never committed.
- All SQL queries use parameterized statements (`?` placeholders via `mysql2`), so there's no SQL injection surface.
- Passwords are hashed with bcrypt; plaintext passwords are never stored.
- Every protected route requires a valid JWT, checked server-side, with role-based authorization on admin-only and role-specific endpoints.

## Project docs

- [CONTRIBUTING.md](CONTRIBUTING.md) — how to set up a dev environment and submit changes
- [CHANGELOG.md](CHANGELOG.md) — release history
- [SECURITY.md](SECURITY.md) — vulnerability reporting and security practices
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- [docs/](docs/) — deeper architecture notes and diagrams

## License

Copyright © 2026 Chatush Raj Thotamsetty. **All rights reserved.**

This code is published for viewing and evaluation only. It may not be copied, reused, modified or redistributed, in whole or in part, without written permission. See [LICENSE](LICENSE) for the full terms.
