# Verdant — Backend (reserved)

This iteration ships **frontend only**. The backend is intentionally empty; it
exists to keep the repository modular and to document the API contracts that the
frontend's mock service layer (`frontend/src/services/`) mirrors. When the real
backend is built, it should implement these endpoints so the frontend can swap
mock calls for HTTP without changing feature code.

## Contracts mirrored by the frontend mock layer

| Frontend service | Method | Intended endpoint |
| :--- | :--- | :--- |
| `auth.service` | `login` | `POST /auth/login` |
| `auth.service` | `logout` | `POST /auth/logout` |
| `spaces.service` | `getSpaces` | `GET /spaces` |
| `spaces.service` | `createSpace` | `POST /spaces` |
| `spaces.service` | `getUploadTargets` | `POST /spaces/:id/uploads` (S3 presigned) |
| `spaces.service` | `getAnalysisStatus` | `GET /analysis/:id/status` |
| `community.service` | `getPosts` | `GET /posts?cursor={last_id}&limit={n}` (cursor only) |
| `marketplace.service` | `getListings` | `GET /listings?category={c}` |
| `plants.service` | `searchCatalog` | `GET /catalog?q={query}` |
| `assistant.service` | _(stub)_ | `POST /assistant/ask` (future) |

## Conventions

- **Pagination:** cursor-based only (offset strategies forbidden to avoid feed jank).
- **Uploads:** client streams directly to presigned S3 destinations; backend issues targets.
- **Analysis:** asynchronous worker; frontend polls `/analysis/:id/status` until `complete`.
