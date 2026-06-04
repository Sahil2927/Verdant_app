# Verdant — Frontend Implementation Doc

> Scope: **Frontend only** (Ionic React + Vite + Capacitor). The backend is **out of scope** for this iteration and is represented by a swappable mock service layer. Code structure keeps **frontend and backend fully separated** at the repository root.

---

## 1. Verified Constraints (do not assume otherwise)

These were verified, not assumed, and drive several decisions:

1. **Ionic React 8 only supports React Router v5.** RR6 support is an unreleased PR targeting Ionic v9. We therefore pin `react-router@5` / `react-router-dom@5`. Source: [Ionic PR #30831](https://github.com/ionic-team/ionic-framework/pull/30831), [issue #24177](https://github.com/ionic-team/ionic-framework/issues/24177).
2. **`@capacitor/camera` v8.1.0 (2026‑04‑13) deprecated `getPhoto`/`pickImages`.** Use `takePhoto()` and `chooseFromGallery({ allowMultipleSelection, limit })`. Source: [Capacitor Camera docs](https://capacitorjs.com/docs/apis/camera).

---

## 2. Confirmed Decisions

| Topic | Decision |
| :--- | :--- |
| UI framework | Ionic React 8 (keep `Ion*` primitives) |
| Build tool | Vite 5 |
| Native shell | Capacitor 7 (camera via `@capacitor/camera` ^8.1) |
| Router | `react-router@5` + `@ionic/react-router` ^8 |
| State | Zustand (client/UI) + TanStack Query (server/async) |
| Styling | Ionic CSS variables + Tailwind utilities |
| Theme | Modern, light & dark **pastel** palette only |
| Backend | None yet — mock service layer with real contracts, swappable |
| Auth | Mock session (no real provider) |
| Landing page | In scope (public marketing page + Sign in / Get Started) |
| AI query section | UI/input **stub only** (no answer logic yet) |
| Forms | react-hook-form + zod (integer-enforced dimensions) |

---

## 3. Repository Layout (frontend / backend separation)

```
verdant/
├─ docs/
│  └─ frontend-implementation.md      # this file
├─ frontend/                          # ── ALL frontend code lives here ──
│  ├─ index.html
│  ├─ vite.config.ts
│  ├─ tailwind.config.ts
│  ├─ capacitor.config.ts
│  ├─ tsconfig.json
│  ├─ package.json
│  └─ src/ ...                         # see §6
└─ backend/                           # ── reserved, OUT OF SCOPE this iteration ──
   └─ README.md                       # documents the API contracts the frontend mocks
```

- The frontend never imports from `backend/`. It talks only to its own `src/services/` layer.
- `backend/README.md` records the API contracts (presigned upload, analysis status, cursor pagination, geohash) so the future backend matches the mock seam exactly.

---

## 4. Dependencies

```jsonc
// frontend/package.json (key deps)
{
  "dependencies": {
    "@ionic/react": "^8",
    "@ionic/react-router": "^8",
    "ionicons": "^7",
    "react": "^18",
    "react-dom": "^18",
    "react-router": "^5",
    "react-router-dom": "^5",
    "@capacitor/core": "^7",
    "@capacitor/app": "^7",
    "@capacitor/camera": "^8.1",
    "@capacitor/status-bar": "^7",
    "@capacitor/keyboard": "^7",
    "@capacitor/haptics": "^7",
    "zustand": "^5",
    "@tanstack/react-query": "^5",
    "react-hook-form": "^7",
    "zod": "^3",
    "axios": "^1"
  },
  "devDependencies": {
    "@capacitor/cli": "^7",
    "@vitejs/plugin-react": "^4",
    "@types/react-router-dom": "^5",
    "typescript": "^5",
    "vite": "^5",
    "tailwindcss": "^3",
    "postcss": "^8",
    "autoprefixer": "^10",
    "vitest": "^2",
    "@testing-library/react": "^16"
  }
}
```

> If a fresh `vite` minor breaks the Ionic build, pin a known-good patch (historical Ionic+Vite issue). Verify `npm run build` after install.

---

## 5. Setup Steps

```bash
# from repo root
mkdir frontend backend docs
cd frontend
npm create vite@latest . -- --template react-ts
npm i @ionic/react @ionic/react-router ionicons react-router@5 react-router-dom@5
npm i @capacitor/core @capacitor/app @capacitor/camera @capacitor/status-bar @capacitor/keyboard @capacitor/haptics
npm i zustand @tanstack/react-query react-hook-form zod axios
npm i -D @capacitor/cli @types/react-router-dom tailwindcss postcss autoprefixer
npx tailwindcss init -p
npx cap init Verdant com.verdant.app
```

`src/main.tsx` must call `setupIonicReact()`, import Ionic core CSS + `theme/tokens.css` + Tailwind entry, and wrap `<App/>` in `QueryClientProvider`.

---

## 6. Frontend Source Structure (modular, feature-sliced)

```
frontend/src/
├─ main.tsx                      # setupIonicReact, providers, CSS imports
├─ App.tsx                       # public + app routing zones
│
├─ app/
│  ├─ routes.ts                  # route constants (no magic strings)
│  ├─ AppShell.tsx               # IonTabs + IonRouterOutlet + GlobalFooterNavBar
│  └─ RequireAuth.tsx            # gate based on auth.store
│
├─ theme/
│  ├─ tokens.css                 # pastel light/dark --ion-color-* variables
│  ├─ palettes.ts                # token map mirrored into Tailwind
│  └─ useColorScheme.ts          # light/dark resolve + persist
│
├─ components/                   # GLOBAL reusable design system
│  ├─ primitives/
│  │  ├─ AppButton/              # variant|size|loading|icon, wraps IonButton
│  │  ├─ AppCard/                # AppCard + .Media/.Header/.Body/.Footer
│  │  ├─ MicroBadge/             # mono|light|warning|accent
│  │  ├─ InitialsAvatar/         # img or canvas-initials fallback
│  │  ├─ NumberField/            # integer-only input
│  │  ├─ Sparkle/                # AI sparkle visual
│  │  └─ Skeleton/               # lazy-media placeholders
│  ├─ layout/
│  │  ├─ GlobalHeader.tsx        # IonHeader + profile anchor + popover
│  │  ├─ ProfileMenu.tsx         # Profile / Settings / Logout
│  │  └─ GlobalFooterNavBar.tsx  # tabs + center IonFab action hub
│  └─ feedback/
│     ├─ EmptyState.tsx          # reused across all empty screens
│     └─ AlertBanner.tsx         # amber regional pest/disease banner
│
├─ features/
│  ├─ landing/views/LandingView.tsx
│  ├─ auth/views/SignInView.tsx
│  ├─ spaces/
│  │  ├─ views/DashboardView.tsx
│  │  ├─ views/SpaceCreationView.tsx
│  │  ├─ components/GardenSpaceCard.tsx
│  │  ├─ components/PlantMiniAvatar.tsx
│  │  ├─ workflow/spaceCreation.machine.ts   # 4-frame state machine
│  │  └─ hooks/useSpaces.ts
│  ├─ plants/views/PlantAddView.tsx
│  ├─ community/
│  │  ├─ views/CommunityView.tsx              # IonInfiniteScroll, cursor pagination
│  │  └─ components/PostCard.tsx
│  ├─ marketplace/
│  │  ├─ views/MarketplaceView.tsx
│  │  └─ components/ListingCard.tsx, CategoryChips.tsx
│  ├─ assistant/components/AskVerdantCard.tsx # UI STUB only
│  └─ settings/
│     ├─ views/SettingsView.tsx               # notifications on/off
│     └─ views/ProfileView.tsx
│
├─ services/                     # SWAPPABLE data layer (mock now)
│  ├─ http/client.ts             # axios + upload progress events
│  ├─ mock/db.ts                 # seed data + simulated latency
│  ├─ spaces.service.ts
│  ├─ community.service.ts
│  ├─ marketplace.service.ts
│  ├─ assistant.service.ts       # placeholder, not wired this iteration
│  └─ auth.service.ts            # mock login/logout/session
│
├─ stores/
│  ├─ auth.store.ts              # current user + session
│  ├─ settings.store.ts          # notifications + theme (persisted)
│  └─ ui.store.ts                # FAB open, popover, transient UI
│
├─ models/                       # domain types
│  ├─ space.ts  plant.ts  post.ts  listing.ts  user.ts  settings.ts
│
└─ lib/
   ├─ volume.ts                  # L*W*H -> liters
   ├─ geohash.ts                 # region badge formatting
   └─ format.ts
```

---

## 7. Routing (two zones)

```ts
// app/routes.ts
export const ROUTES = {
  landing: '/',
  signIn: '/signin',
  dashboard: '/app/dashboard',
  community: '/app/community',
  marketplace: '/app/marketplace',
  spaceCreate: '/app/space/create',
  plantAdd: '/app/plant/add',
  settings: '/app/settings',
  profile: '/app/profile',
} as const;
```

```tsx
// App.tsx
<IonApp>
  <IonReactRouter>
    <IonRouterOutlet>
      <Route exact path="/" component={LandingView} />
      <Route exact path="/signin" component={SignInView} />
      <Route path="/app">
        <RequireAuth><AppShell /></RequireAuth>
      </Route>
    </IonRouterOutlet>
  </IonReactRouter>
</IonApp>
```

```tsx
// app/AppShell.tsx
<IonTabs>
  <IonRouterOutlet>
    <Route exact path="/app/dashboard" component={DashboardView} />
    <Route exact path="/app/community" component={CommunityView} />
    <Route exact path="/app/marketplace" component={MarketplaceView} />
    <Route exact path="/app/space/create" component={SpaceCreationView} />
    <Route exact path="/app/plant/add" component={PlantAddView} />
    <Route exact path="/app/settings" component={SettingsView} />
    <Route exact path="/app/profile" component={ProfileView} />
    <Route exact path="/app"><Redirect to="/app/dashboard" /></Route>
  </IonRouterOutlet>
  <GlobalFooterNavBar />
</IonTabs>
```

- `RequireAuth`: if `!auth.store.session` → `<Redirect to="/signin" />`.
- `GlobalHeader` is rendered per-page inside each `IonPage` (so titles/back behavior differ per view).

---

## 8. Theming — Pastel Light & Dark

- `theme/tokens.css` defines `--ion-color-*`, `--ion-background-color`, `--ion-text-color` for light, and a `.dark` (or Ionic `dark.class`) override for dark.
- `palettes.ts` mirrors the same hex values so Tailwind `bg-primary` == Ion `color="primary"`.
- `useColorScheme.ts` resolves system preference + manual override from `settings.store` and toggles the `.dark` class on `<html>`.

| Token | Light | Dark | Use |
| :-- | :-- | :-- | :-- |
| primary | `#6CC08B` | `#4FA378` | brand / CTAs |
| secondary | `#A7D7C5` | `#5E8F7E` | climate-zone badge |
| warning | `#F6D7A7` | `#C9A867` | regional alert banner |
| accent (AI) | `#C9B6F2` | `#9C86D9` | Ask-Verdant sparkles |
| surface | `#F7FAF7` | `#1A211C` | cards |
| background | `#FBFDFB` | `#121712` | page |

---

## 9. Reusable Component Specs

| Component | Props (key) | Wraps | Notes |
| :-- | :-- | :-- | :-- |
| `AppButton` | `variant`,`size`,`loading`,`iconStart/End`,`fullWidth` | `IonButton` | single source for all CTAs |
| `AppCard` | compound: `Media/Header/Body/Footer` | `IonCard` | used by space/post/listing cards |
| `MicroBadge` | `variant: mono\|light\|warning\|accent` | `IonBadge` | dimension/volume/light chips |
| `InitialsAvatar` | `src?`,`name` | `IonAvatar` | canvas-initials fallback |
| `NumberField` | `value`,`min`,`integerOnly` | `IonInput` | rejects decimals/negatives |
| `EmptyState` | `icon`,`title`,`subtitle`,`cta` | — | reused on all empty screens |
| `AlertBanner` | `tone`,`message`,`icon` | — | amber pest/disease banner |
| `Sparkle` | `size`,`animated` | — | AI accent |
| `Skeleton` | `variant`,`count` | — | lazy-media placeholders |

**Rule:** feature views never style raw `Ion*` components directly — they compose these primitives (non-redundant, theme-consistent).

---

## 10. Views

- **LandingView** (public): hero "Grow smarter, not harder", stats row (10k+/50k+/200+/98%), feature grid (6 cards), "Get started in minutes" steps, footer. CTAs route to `/signin`.
- **SignInView**: mock auth; on submit `auth.service.login()` → `auth.store.setSession()` → redirect `/app/dashboard`.
- **DashboardView**: `AskVerdantCard` (stub) at top, then responsive grid of `GardenSpaceCard`, `EmptyState` when empty.
- **CommunityView**: `IonInfiniteScroll`, cursor pagination only (`getPosts({ cursor })`), `PostCard` with lazy media + `Skeleton`.
- **MarketplaceView**: `CategoryChips` (All/Seeds/Soil/Nutrients/Tools/Plants), `ListingCard` grid, `EmptyState`.
- **SpaceCreationView**: 4-frame workflow (§12).
- **PlantAddView**: catalog search → select cultivar → allocate to space/container.
- **SettingsView**: Notifications on/off `IonToggle` bound to `settings.store`; theme toggle.
- **ProfileView**: mock user info.

### GardenSpaceCard mapping

| Layer | Source |
| :-- | :-- |
| Media header | `space.primaryPhotoUrl` |
| Title + badge | `space.name` + `space.climateZone` / region geohash |
| Micro-badges | dimensions `LxW cm`, `calculatedVolumeLiters` L, `estimatedLightExposure` |
| Conditional banner | `space.regionalAlerts?.pestTag` → `AlertBanner` |
| Allocated cultivars | horizontal scroll of `PlantMiniAvatar` from `space.activePlants` |

---

## 11. State & Data Layer

- **TanStack Query** for reads: `useSpaces`, `usePostsInfinite` (cursor), `useListings`. Handles cache/retry/infinite.
- **Zustand** for client state: `auth.store`, `settings.store` (persisted via `persist` middleware), `ui.store`.
- **`services/`** is the only network seam. Each function returns a typed promise from `mock/db.ts` with simulated latency now; later swap the body for `http/client.ts` calls without touching components.

### Mock service contracts (mirror future backend)

```ts
// spaces.service.ts
getSpaces(): Promise<Space[]>
createSpace(input: CreateSpaceInput): Promise<{ id: string }>
getUploadTargets(spaceId: string, count: number): Promise<PresignedTarget[]>   // S3 presigned seam
getAnalysisStatus(spaceId: string): Promise<{ status: 'pending'|'processing'|'complete'; space?: Space }>

// community.service.ts
getPosts(params: { cursor?: string; limit: number }): Promise<{ items: Post[]; nextCursor?: string }>  // cursor only

// auth.service.ts
login(creds): Promise<Session>;  logout(): Promise<void>;  getSession(): Session | null
```

---

## 12. Space Creation Workflow (4-frame state machine)

State machine in `features/spaces/workflow/spaceCreation.machine.ts`; the view stays presentational.

1. **Frame 1 — Form**: name, `NumberField` length/width/height (zod integer enforcement), light exposure, climate zone, notes.
2. **Frame 2 — Capture**: 3–5 overlapping exposures.
   ```ts
   const { results } = await Camera.chooseFromGallery({ allowMultipleSelection: true, limit: 5, quality: 90 });
   // or loop Camera.takePhoto() for live multi-shot
   ```
   Persist file handles in machine state; enforce min 3.
3. **Frame 3 — Upload**: `getUploadTargets()` → multipart upload via axios with `onUploadProgress` → progress bar.
4. **Frame 4 — Analysis**: loading screen with rotating tips; poll `getAnalysisStatus(id)` until `complete`; navigate to new card.

---

## 13. Domain Models

```ts
// models/space.ts
export interface Space {
  id: string;
  name: string;
  dimensions: { length: number; width: number; height?: number };  // cm, integers
  calculatedVolumeLiters: number;
  estimatedLightExposure: string;        // e.g. "Partial Shade"
  climateZone?: string;
  regionGeohash?: string;
  primaryPhotoUrl?: string;
  regionalAlerts?: { pestTag: string };
  activePlants: Plant[];
}
```
Plus `Plant`, `Post` (cursor-friendly id), `Listing` (category enum), `User`, `Settings { notificationsEnabled: boolean; theme: 'light'|'dark'|'system' }`.

---

## 14. Build Order (task breakdown)

1. Scaffold `frontend/` (Vite + Ionic + Capacitor + Tailwind); `backend/README.md` contract stub.
2. Theme tokens + `useColorScheme` + Tailwind mirror.
3. Routing zones (`App.tsx`, `AppShell`, `RequireAuth`, `routes.ts`).
4. Design-system primitives (§9).
5. Shell chrome: `GlobalHeader` + `ProfileMenu`, `GlobalFooterNavBar` + FAB.
6. Mock services + Zustand stores + Query client + seed data + mock auth.
7. Landing + SignIn.
8. Dashboard (`GardenSpaceCard` + `AskVerdantCard` stub).
9. Community + Marketplace.
10. Space-creation workflow (Capacitor camera).
11. Plant add + Settings (notifications) + Profile.
12. Polish: dark mode, skeletons, transitions, a11y, basic vitest coverage.

---

## 15. Out of Scope (this iteration)

- Real backend / database / S3 (mocked via `services/`).
- Real authentication provider (mock session only).
- AI answer logic for Ask-Verdant (UI stub only).
- Real-time regional alert feeds (static mock data).
