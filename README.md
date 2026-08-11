# Produck

Produck is a small productivity app for keeping notes: sign up, log in, create, edit, and delete your own notes.

Produck is a single [Next.js](https://nextjs.org) application. The frontend and the API live in the same project, side by side, with clear folders for each.

This README is written for a developer who already knows React but is new to Next.js. It explains what each part of the project does, where new code should go, and why the project is organized this way.

## Tech stack

**Frontend**

- **Next.js 16** — App Router, `src/` directory
- **React 19** + **TypeScript**
- **MUI** for UI components, **Emotion** for styling
- **TanStack Query** for server state (fetching, caching, mutations)
- **TanStack Form** for form state (signup, login, create/edit note)
- **Zod** for validating data at runtime (API responses, forms)
- **motion** for small UI animations

**Backend**

- **Next.js Route Handlers** (`src/app/api/**`) — the API
- **MongoDB** + **Mongoose** for the database
- **jsonwebtoken** + **bcryptjs** for authentication
- **express-validator** + **Zod** for validating incoming requests

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with real values — see [Environment variables](#environment-variables). You need a MongoDB instance reachable at `MONGODB_URI` (a local `mongod`, or a connection string from MongoDB Atlas).

3. **Start the dev server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000). Sign up, log in, and create a note.

Other scripts:

```bash
npm run build   # production build (also type-checks)
npm run start   # run the production build
npm run lint    # eslint
```

## Project structure

```text
produck/
├── src/
│   ├── app/                        # Next.js App Router — routes and API endpoints
│   │   ├── layout.tsx              # root layout (Server Component)
│   │   ├── page.tsx                # "/" landing page (Server Component)
│   │   ├── HomeActions.tsx         # small client widget used only by page.tsx
│   │   ├── (auth)/                 # route group: signup + login share a layout
│   │   │   ├── layout.tsx
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── (protected)/            # route group: requires the user to be signed in
│   │   │   ├── layout.tsx          # redirects to /login if signed out
│   │   │   └── notes/
│   │   │       ├── page.tsx           # "/notes" — the notes list
│   │   │       ├── loading.tsx
│   │   │       ├── error.tsx
│   │   │       ├── new/page.tsx       # "/notes/new" — create note
│   │   │       └── [id]/
│   │   │           ├── page.tsx            # "/notes/:id" — edit note
│   │   │           ├── EditNoteSection.tsx # client component used by page.tsx
│   │   │           ├── loading.tsx
│   │   │           ├── error.tsx
│   │   │           └── not-found.tsx
│   │   └── api/                    # the API, as Next.js Route Handlers
│   │       ├── health/route.ts
│   │       ├── auth/
│   │       │   ├── signup/route.ts
│   │       │   ├── login/route.ts
│   │       │   ├── logout/route.ts
│   │       │   └── fetchuserdetails/route.ts
│   │       └── notes/
│   │           ├── route.ts
│   │           └── [id]/route.ts
│   │
│   ├── components/                 # reusable UI, not tied to one feature
│   │   ├── ui/StatusBadge.tsx           # generic — knows nothing about any feature
│   │   ├── layout/PageContainer.tsx     # page structure (max width, padding)
│   │   ├── layout/AppHeader.tsx         # app-wide navigation and logout
│   │   └── shared/EmptyState.tsx        # a reusable "empty list" UI convention
│   │
│   ├── features/                   # feature-specific code, grouped by domain
│   │   ├── auth/
│   │   │   ├── components/         # LoginForm.tsx, RegisterForm.tsx
│   │   │   ├── hooks/              # useAuth, useLogin, useRegister, useLogout, useCurrentUser
│   │   │   ├── schemas/            # auth.schema.ts (Zod)
│   │   │   ├── services/           # auth.service.ts
│   │   │   └── index.ts
│   │   └── notes/
│   │       ├── components/         # NoteCard.tsx, NoteListSection.tsx, CreateNoteForm.tsx, EditNoteForm.tsx
│   │       ├── hooks/              # useNotes, useNote, useCreateNote, useUpdateNote, useDeleteNote
│   │       ├── schemas/            # note.schema.ts (Zod)
│   │       ├── services/           # note.service.ts
│   │       └── index.ts
│   │
│   ├── providers/                  # React providers mounted once, in the root layout
│   │   ├── AppProvider.tsx         # combines the three below
│   │   ├── ThemeProvider.tsx       # MUI theme (light/dark)
│   │   ├── QueryProvider.tsx       # the TanStack Query client
│   │   └── AuthProvider.tsx        # current user / auth state
│   │
│   ├── lib/                        # generic infrastructure, no feature knowledge
│   │   ├── api/                    # client.ts (fetch wrapper), types.ts
│   │   ├── query/config.ts         # TanStack Query defaults
│   │   └── utils/                  # formatDate.ts, getFieldErrorMessage.ts
│   │
│   ├── config/env.server.ts        # validates server-only env vars with Zod
│   ├── types/common.types.ts       # small cross-feature TypeScript types
│   └── theme/theme.ts              # MUI theme definition
│
├── server/                         # backend logic, used only by src/app/api/**
│   ├── config/db.ts                # Mongoose connection
│   ├── models/                     # user.model.ts, note.model.ts
│   ├── services/                   # auth.service.ts, note.service.ts
│   ├── controllers/                # auth.controller.ts, note.controller.ts
│   ├── validators/note.validator.ts
│   ├── auth/session.ts             # cookie helpers + requireAuth()
│   └── utils/                      # ApiError, apiResponse, handleApiError, withErrorHandling
│
├── public/                         # static assets served as-is
├── .env.example                    # template — copy to .env.local
├── .env.local                      # your real values (git-ignored)
├── package.json
├── tsconfig.json                   # path aliases: @/* → src/*, @server/* → server/*
├── next.config.ts
└── README.md
```

## Learning the App Router basics

Everything under `src/app/` uses the **Next.js App Router**. Coming from plain React, the important difference is that certain file names inside `app/` are not just convention — Next.js treats them specially and wires them into routing automatically.

- **`page.tsx`** — makes a folder a visitable route. `app/(protected)/notes/page.tsx` is what renders at `/notes`.
- **`layout.tsx`** — wraps every page below it (and persists between page navigations, so it doesn't remount). `app/layout.tsx` is the root layout for the whole app.
- **`loading.tsx`** — shown automatically while a page (or its data) is loading.
- **`error.tsx`** — shown automatically if a page throws an error while rendering.
- **`not-found.tsx`** — shown when a route or a piece of data isn't found.
- **`route.ts`** — instead of a page, this makes the folder an API endpoint. It exports functions named after HTTP methods (`GET`, `POST`, `PATCH`, `DELETE`).
- **Route groups**, like `(auth)` and `(protected)` — a folder wrapped in parentheses groups routes together (e.g. to share a layout) without adding a segment to the URL. `(protected)/notes` is still just `/notes`.
- **Dynamic routes**, like `[id]` — a folder name in square brackets becomes a URL parameter. `notes/[id]/page.tsx` matches `/notes/anything`, and that `anything` is available to the page as a param.

## What goes where

- **`app/`** — routes only: pages, layouts, loading/error/not-found states, and Route Handlers. A small client component colocated right next to the page that uses it (like `HomeActions.tsx` or `EditNoteSection.tsx`) is the one exception — everything else belongs elsewhere.
- **`components/`** — UI that isn't specific to any one feature, split by how generic it is: `ui` (no domain knowledge at all), `layout` (page structure), `shared` (an app-wide convention like an empty state).
- **`features/`** — one folder per domain (`auth`, `notes`). A `NoteCard` belongs in `features/notes/components`, not the global `components/` folder, because it knows what a note is — it renders note fields, not generic props. Keeping a feature's components, hooks, schemas, and services together means you can find, change, or remove the whole feature in one place.
- **`providers/`** — global React providers/context, mounted once in the root layout, wrapping the whole app.
- **`lib/`** — generic infrastructure that any feature can use but that has no knowledge of a specific domain, like the fetch wrapper or TanStack Query config. `lib/api/client.ts` doesn't know what a "note" is — it only knows how to call an HTTP API.
- **`server/`** — server-only backend logic, split into layers:

  ```text
  Route Handler
      ↓
  Controller
      ↓
  Service
      ↓
  Model
      ↓
  MongoDB
  ```

  - **Route Handler** (`src/app/api/**/route.ts`) — the HTTP entry point. Parses the request and calls a controller.
  - **Controller** (`server/controllers/`) — reads the request, validates input, calls a service, and shapes the response.
  - **Service** (`server/services/`) — the actual business logic (hashing a password, checking note ownership).
  - **Model** (`server/models/`) — the Mongoose schema that talks to MongoDB.

  `server/` sits outside `src/`, so only `src/app/api/**` imports it — pages and components never touch it directly.

## System Architecture

This diagram shows how a single user action — like loading the notes list — travels through the whole app, frontend to database.

```mermaid
flowchart TD
    User[User / Browser]

    subgraph Frontend["Next.js Frontend (src/)"]
        Page[Page / Client Component]
        Form[TanStack Form]
        Query[TanStack Query]
        Hook[Feature Hook]
        Service[Feature Service]
        Zod1[Zod schema]
        APIClient[API Client - lib/api/client.ts]
        Auth[AuthProvider]
    end

    subgraph Backend["Next.js Backend (server/)"]
        Route[Route Handler]
        Controller[Controller]
        ServerService[Service]
        Model[Mongoose Model]
    end

    Cookie[(HttpOnly session cookie)]
    DB[(MongoDB)]

    User --> Page
    Page --> Form
    Page --> Query
    Auth -.->|provides current user| Page
    Form --> Hook
    Query --> Hook
    Hook --> Service
    Service --> Zod1
    Service --> APIClient
    APIClient -->|cookie sent automatically| Route
    Cookie -.-> APIClient
    Route --> Controller
    Controller --> ServerService
    ServerService --> Model
    Model --> DB
    Route -.->|sets/reads| Cookie
```

**In plain English:** a page renders in the browser and either reads data with TanStack Query or collects input with TanStack Form. Either way, a feature hook calls a feature service, which validates the response shape with Zod and calls the shared API client. The API client sends a request (with the browser automatically attaching the HttpOnly session cookie) to a Next.js Route Handler, which hands off to a controller, then a service, then a Mongoose model, which reads or writes MongoDB. The result flows back up the same chain to update what the user sees.

## Server vs. Client Components

- **Server Components are the default** for anything in `app/`. They render on the server and send no extra JavaScript to the browser. Use them for static markup or anything that just reads data — most `page.tsx` files and `layout.tsx` in this app are Server Components.
- **`"use client"`** at the top of a file makes it a Client Component. You need this the moment a component uses `useState`, `useEffect`, React Context, or a browser API. Every provider (`ThemeProvider`, `QueryProvider`, `AuthProvider`) and every form (`LoginForm`, `CreateNoteForm`, ...) is a Client Component for this reason.
- **The pattern used throughout Produck**: a page stays a Server Component with a small static shell, and delegates the interactive part to one Client Component. For example, `notes/page.tsx` is a Server Component that renders `NoteListSection`, a Client Component that does the actual data fetching. This keeps the JavaScript sent to the browser limited to the parts that truly need it.

## Frontend data flow

```text
Component
    ↓
TanStack Query Hook
    ↓
Feature Service
    ↓
API Client
    ↓
Next.js Route Handler
```

From there, the request continues through the backend:

```text
Route Handler
    ↓
Controller
    ↓
Service
    ↓
Model
    ↓
MongoDB
```

This is the normal path for every frontend request in Produck. A component never calls `fetch` directly — only `lib/api/client.ts` does. Components call hooks, hooks call feature services, and feature services call the API client.

## Forms

Produck uses three libraries together for forms, each with one job:

```text
TanStack Form
→ field values, field state, validation on blur/submit, submitting state

Zod
→ validation schemas (shared by form fields and by service-layer response checks)

TanStack Query
→ server state — the mutation itself, its pending/error state, cache invalidation
```

The signup, login, create-note, and edit-note forms all use TanStack Form for field state and a Zod schema for validation, then call a TanStack Query mutation on submit. A field-level error (like an invalid email) comes from Zod and renders under that field. An API-level error (like "email already exists") comes from the mutation and renders separately, usually as an alert above the form.

## Authentication

Logging in creates a JWT and stores it in an HttpOnly cookie:

```text
Login
   ↓
Next.js Route Handler
   ↓
Authentication service
   ↓
JWT created
   ↓
HttpOnly cookie set on the response
   ↓
Browser
```

Every protected request then works like this:

```text
Browser
   ↓
HttpOnly cookie automatically sent
   ↓
Route Handler
   ↓
requireAuth()
   ↓
JWT verification
   ↓
Controller
   ↓
Service
```

The JWT is stored in an **HttpOnly cookie** rather than somewhere JavaScript can read it (like `localStorage`). This means client-side code — including this app's own — never touches the raw token, and it can't be stolen through an XSS attack that runs JavaScript in the page. The browser attaches the cookie automatically on same-origin requests, so the frontend doesn't need to manage an auth header at all.

`requireAuth()` (`server/auth/session.ts`) is the actual security boundary: it runs inside every protected controller and verifies the JWT on every request, regardless of what any page does. A client-side redirect to `/login` for a signed-out visitor is a UX nicety, not what keeps data safe.

## API architecture

Produck's API lives under:

```text
src/app/api/
```

Each `route.ts` file is a **Next.js Route Handler** — it exports functions named after HTTP methods (`GET`, `POST`, `PATCH`, `DELETE`) and is the HTTP entry point for that endpoint. From there, every request follows the same layered flow:

```text
Route Handler
→ Controller
→ Service
→ Model
→ MongoDB
```

The Route Handler parses the request and delegates; the controller validates input and shapes the response; the service holds the actual logic; the model defines the MongoDB schema through Mongoose.

## Environment variables

Copy `.env.example` to `.env.local` (git-ignored) and fill in real values — never commit `.env.local`.

| Variable | Used by | Purpose |
|---|---|---|
| `MONGODB_URI` | `server/config/db.ts` | MongoDB connection string |
| `JWT_SECRET` | `server/services/auth.service.ts`, `server/auth/session.ts` | Secret used to sign and verify JWTs |

Both variables are **server-only** — neither has a `NEXT_PUBLIC_` prefix, so Next.js never sends them to the browser. They're read through `src/config/env.server.ts`, which imports the `server-only` package; that turns an accidental import of this file from client code into a build error, so the boundary is enforced by tooling, not just by convention. Secrets like `JWT_SECRET` must never end up in client-side code, since anything sent to the browser is visible to anyone using the app.

## Images and static assets

**`public/`** is for static assets served as-is from the site root:

```text
public/
├── logo.svg
├── images/
└── icons/
```

A file placed at `public/logo.svg` is reachable at `/logo.svg`. This is the right place for things like a favicon, a logo, or icons that aren't already covered by `@mui/icons-material`.

An image tightly coupled to one component (used nowhere else) can instead be colocated next to that component and imported directly — this lets Next.js optimize it and makes the one-to-one relationship obvious. Either way, prefer Next.js's `<Image>` component over a plain `<img>` tag, since it handles sizing and optimization automatically.

## Development conventions

| Kind | Convention | Example |
|---|---|---|
| Components | `PascalCase.tsx` | `NoteCard.tsx` |
| Hooks | `useSomething.ts` | `useNotes.ts` |
| Schemas | `something.schema.ts` | `note.schema.ts` |
| Services | `something.service.ts` | `note.service.ts` |
| Route Handlers | `route.ts` inside the matching `app/api/**` folder | `app/api/notes/route.ts` |

- **Feature-based organization**: each feature under `features/` owns its own components, hooks, schemas, and services, exported through one `index.ts`. Other code imports from `@/features/notes`, not from a specific internal file, so a feature's internals can change without breaking its callers.
- **Path aliases**: `@/*` maps to `src/*`, and `@server/*` maps to `server/*` (used only from `src/app/api/**`, the one place allowed to import from `server/`).
- **Adding a new feature**: create `features/<name>/` with the same shape as `features/notes/`, add its pages under `src/app/(protected)/<name>/` if it needs auth, and add a model/service/controller under `server/` plus a matching Route Handler under `src/app/api/<name>/` if it needs new backend behavior.
