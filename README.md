# Verdant_app

Smart garden management — map growing spaces, track plants, connect with local gardeners, and source supplies.

## Repository layout

```
verdant/
├── frontend/     Ionic React + Vite + Capacitor (this iteration)
├── backend/      Reserved — API contracts documented in backend/README.md
└── docs/         Design and implementation docs
```

Frontend and backend are **fully separated**. The frontend talks only to `frontend/src/services/` (mock layer today, real HTTP later).

## Quick start (frontend)

```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

- **Landing:** `/`
- **Sign in (mock):** `/signin` — any credentials work
- **App (authenticated):** `/app/dashboard`

## Scripts

| Command | Location | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `frontend/` | Vite dev server |
| `npm run build` | `frontend/` | Production build |
| `npm run lint` | `frontend/` | ESLint |
| `npm run typecheck` | `frontend/` | TypeScript check |
| `npm run cap:sync` | `frontend/` | Build + Capacitor sync |

## Native (Capacitor)

After a production build:

```bash
cd frontend
npx cap add android   # or: npx cap add ios
npm run cap:sync
npm run cap:open:android
```

## Documentation

- [Frontend implementation plan](docs/frontend-implementation.md)
- [Backend API contracts (stub)](backend/README.md)
