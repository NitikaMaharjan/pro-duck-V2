# Produck

Produck is a small productivity app for keeping notes: sign up, log in,
create/edit/delete your own notes. This repository is a single Next.js
(App Router) project — the frontend and the API live together, with clear
boundaries between them, rather than as two separate projects.

This README exists to teach that structure. If you already know React and
are new to Next.js, this is written for you: it explains not just what's
here, but why it's organized this way.

## Tech stack

**Frontend**

- **Next.js 16** (App Router, `src/` directory, React Compiler enabled)
- **React 19** + **TypeScript** (strict mode)
- **MUI** for components, **Emotion** for styling (via `@mui/material-nextjs`)
- **TanStack Query** for server state (caching, loading/error, mutations)
- **TanStack Form** for form state (login, register, create/edit note)
- **Zod** for runtime validation (API responses, forms, env vars)
- **motion** for animation (used sparingly — one subtle fade-in on `NoteCard`)

**Backend** (lives inside this same project — see "Backend architecture")

- **Next.js Route Handlers** (`src/app/api/**`) instead of a separate Express
  server
- **MongoDB** + **Mongoose** for the database
- **jsonwebtoken** + **bcryptjs** for authentication
- **express-validator** + **Zod** for request validation (unchanged from the
  original backend — see below)

This project was migrated from a two-project setup (`produck-backend`, an
Express 5 API, and `produck-frontend`, a Next.js skeleton with no real
features yet). The backend's behavior — routes, response shapes, error
codes, auth mechanics — was preserved exactly; only its transport layer
(Express → Next.js Route Handlers) changed, because that's what integrating
it into one Next.js app requires. Details are in "Backend architecture".

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Then edit `.env.local` — see "Environment variables" below for what each
   one does. You need a MongoDB instance reachable at `MONGODB_URI` (a local
   `mongod`, or a connection string from MongoDB Atlas).

3. **Start the dev server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000). Register an account,
   log in, and create a note — that's the whole app.

Other scripts:

```bash
npm run build   # production build (also type-checks)
npm run start   # run the production build
npm run lint    # eslint
```

## Project structure

```
produck/
├── src/
│   ├── app/                        # Next.js App Router — routes only
│   │   ├── layout.tsx              # Root layout (Server Component)
│   │   ├── page.tsx                # "/" landing page (Server Component)
│   │   ├── HomeActions.tsx         # page-specific client widget, colocated with page.tsx
│   │   ├── (auth)/                 # route group — shares an auth-page layout, no URL segment
│   │   │   ├── layout.tsx
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── (protected)/            # route group — shares the auth guard + app header
│   │   │   ├── layout.tsx          # client guard: redirects to /login if signed out
│   │   │   └── notes/
│   │   │       ├── page.tsx        # "/notes" — the notes list
│   │   │       ├── loading.tsx
│   │   │       ├── error.tsx
│   │   │       ├── new/page.tsx    # "/notes/new" — create note
│   │   │       └── [id]/
│   │   │           ├── page.tsx           # "/notes/:id" — edit note
│   │   │           ├── EditNoteSection.tsx # client fetch wrapper, colocated with page.tsx
│   │   │           ├── loading.tsx
│   │   │           ├── error.tsx
│   │   │           └── not-found.tsx
│   │   └── api/                    # the backend's routes, as Route Handlers
│   │       ├── health/route.ts
│   │       ├── auth/{signup,login,logout,fetchuserdetails}/route.ts
│   │       └── notes/route.ts, notes/[id]/route.ts
│   │
│   ├── components/                 # reusable UI, split by how reusable/domain-aware it is
│   │   ├── ui/StatusBadge.tsx           # knows nothing — pure props in, pixels out
│   │   ├── layout/PageContainer.tsx     # page structure (max width, padding)
│   │   ├── layout/AppHeader.tsx         # app-wide nav/logout — knows about auth, not a feature's data
│   │   └── shared/EmptyState.tsx        # an app-wide convention ("empty list"), no specific domain
│   │
│   ├── features/                   # one folder per domain — everything that feature owns
│   │   ├── auth/
│   │   │   ├── components/{LoginForm,RegisterForm}.tsx
│   │   │   ├── hooks/{useAuth,useLogin,useRegister,useLogout,useCurrentUser}.ts
│   │   │   ├── schemas/auth.schema.ts
│   │   │   ├── services/auth.service.ts
│   │   │   └── index.ts
│   │   └── notes/
│   │       ├── components/{NoteCard,NoteListSection,CreateNoteForm,EditNoteForm}.tsx
│   │       ├── hooks/{useNotes,useNote,useCreateNote,useUpdateNote,useDeleteNote}.ts
│   │       ├── schemas/note.schema.ts
│   │       ├── services/note.service.ts
│   │       └── index.ts
│   │
│   ├── providers/                  # app-wide context, mounted once in the root layout
│   │   ├── AppProvider.tsx         # composes the three below
│   │   ├── ThemeProvider.tsx       # MUI theme + light/dark cookie
│   │   ├── QueryProvider.tsx       # the one TanStack QueryClient
│   │   └── AuthProvider.tsx        # user/session state (see "Authentication Architecture")
│   │
│   ├── lib/                        # infrastructure — knows nothing about "Note" or "User"
│   │   ├── api/{client,types,index}.ts         # fetch wrapper (cookie sent automatically), envelope types
│   │   ├── query/config.ts                     # TanStack Query defaults
│   │   └── utils/{formatDate,getFieldErrorMessage}.ts
│   │
│   ├── config/env.server.ts        # Zod-validated server-only env vars
│   ├── types/common.types.ts       # generic cross-feature TS utility types
│   └── theme/theme.ts              # MUI theme definition
│
├── server/                         # the ported backend — imported only by src/app/api/**
│   ├── config/db.ts                # cached Mongoose connection (see below)
│   ├── models/{user,note}.model.ts
│   ├── services/{auth,note}.service.ts
│   ├── controllers/{auth,note}.controller.ts
│   ├── validators/note.validator.ts
│   ├── auth/session.ts             # cookie set/clear + requireAuth() — see "Authentication Architecture"
│   └── utils/{ApiError,apiResponse,handleApiError,withErrorHandling}.ts
│
├── public/                         # static assets served as-is (see "Images and static assets")
├── .env.example                    # template — copy to .env.local
├── .env.local                      # your real values (git-ignored)
├── package.json
├── tsconfig.json                   # path aliases: @/* → src/*, @server/* → server/*
├── next.config.ts
└── README.md
```

### What belongs where, and why

- **`src/app/`** is routes *only* — layouts, pages, loading/error/not-found
  files, and Route Handlers. If a file isn't one of those, it doesn't belong
  here; it belongs in `components/`, `features/`, or `lib/`. The one
  exception is a small client component colocated *next to* the page that
  uses it (`HomeActions.tsx`, `EditNoteSection.tsx`) when that component is
  page-specific glue, not reusable feature logic — the same convention this
  repo's earlier `example` skeleton used.
- **`components/`** is split into three tiers by how reusable something is:
  `ui` (no domain knowledge, e.g. `StatusBadge`), `layout` (page structure,
  e.g. `PageContainer`), and `shared` (an app-wide convention, e.g.
  `EmptyState`). A component that knows about `Note` or `User` doesn't
  belong here — it belongs in that feature's own `components/`.
- **`features/`** holds one folder per domain (`auth`, `notes`). Everything
  that feature needs — its components, hooks, Zod schemas, API service
  functions — lives together, so you can find (or delete, or move) a whole
  feature by looking at one folder, instead of hunting across three generic
  folders for its fragments.
- **`lib/`** is infrastructure that every feature can use but that doesn't
  know about any *specific* feature: the fetch wrapper, the TanStack Query
  config, small cross-feature utilities. `lib/api/client.ts` has never heard
  of a "Note" — it only knows how to talk to *an* HTTP API and unwrap the
  response envelope.
- **`providers/`** is where context/providers are mounted — infrastructure,
  same tier as `lib/`, not a feature. `AuthProvider` lives here (it *owns*
  the token/user state), while the `useAuth()` hook that *reads* it lives in
  `features/auth/hooks/` — the mounting mechanics are infra, the
  feature-facing API is the feature's.
- **`server/`** is the ported backend. It's outside `src/`, so nothing under
  `src/app/**` (pages, components) can accidentally import it — only
  `src/app/api/**` (Route Handlers) does. Every file in it also starts with
  `import "server-only"`, so an accidental import from a Client Component
  fails the build instead of silently leaking server code to the browser.

## Frontend architecture

Data flows in one direction, the same shape for every feature:

```
Route (src/app/**/page.tsx)
      ↓
Page — a Server Component shell (static markup, maybe reads route params)
      ↓
Feature component — "use client", e.g. NoteListSection
      ↓
Feature hook — useNotes() (TanStack Query: caching, loading/error, refetch)
      ↓
Feature service — noteService.getNotes() (plain async function)
      ↓
API client — apiClient.get() (fetch wrapper, unwraps the response envelope)
      ↓
Route Handler — src/app/api/notes/route.ts
      ↓
Controller → Service → Model (server/**, see below)
      ↓
MongoDB
```

Two things are true at every layer above the API client:

1. **Nothing calls `fetch` directly except `lib/api/client.ts`.** Components
   call hooks, hooks call services, services call `apiClient`. This is the
   `Component → Feature hook → Service function → Backend` chain the task
   asked for — visible end to end, no hidden abstraction layers in between.
2. **Nothing trusts a server response until Zod has seen it.** Every service
   function (`note.service.ts`, `auth.service.ts`) runs the API response
   through a schema (`noteSchema.parse(...)`) before returning it. If the
   backend's shape ever changes unexpectedly, this throws immediately at the
   boundary instead of producing a confusing bug three components later.

## Backend architecture

The backend is the same one `produck-backend` had — same models, same
validation rules, same auth mechanics, same error codes. What changed is
only how a request reaches it, because Next.js Route Handlers don't work
like Express routes.

```
src/app/api/notes/[id]/route.ts   (Route Handler — Next.js routing)
      ↓ (extracts the dynamic `id` param, then calls the controller)
server/controllers/note.controller.ts   (adapted from produck-backend's controllers)
      ↓
server/services/note.service.ts         (ported unchanged — business logic, ownership checks)
      ↓
server/models/note.model.ts             (ported unchanged — Mongoose schema)
      ↓
MongoDB
```

**What's identical to the original backend:**

- Response envelope: `{ success: true, data }` on success,
  `{ success: false, error: { message, code, details? } }` on failure.
- JWT mechanics: payload `{ user: { id } }`, signed with `jsonwebtoken`, no
  expiry. **Not identical:** produck-backend read the token from a plain
  `authtoken` header; this app reads it from an HttpOnly cookie instead —
  that's a deliberate security change made after the Next.js migration, not
  part of the migration itself. Full reasoning in "Authentication
  Architecture" below.
- Password hashing: `bcryptjs`, `genSalt(10)` + `hash`.
- Every route, status code, and error code (`NO_TOKEN`, `INVALID_TOKEN`,
  `FORBIDDEN`, `NOTE_NOT_FOUND`, `EMAIL_EXISTS`, `INVALID_CREDENTIALS`,
  `VALIDATION_ERROR`, `INVALID_ID`, `MALFORMED_JSON`, `INTERNAL_ERROR`, ...).
- Note fields and defaults (`title` defaults to `"Untitled"`, `tag` defaults
  to `"General"`, `date` is reset to now on every edit), and the
  express-validator rules for signup/login, and the Zod schemas for notes
  (`server/validators/note.validator.ts`).

**What had to adapt, and why:**

| Express concept | This project | Why |
|---|---|---|
| `router.use(verifyUserToken)` applied once per router | Each protected controller function calls `requireAuth(req)` directly (`server/auth/session.ts`) | Route Handlers have no middleware chain to attach to — the check moved from "applied automatically" to "called explicitly," but does the same thing. |
| Express 5 auto-forwards thrown errors to `next(err)` | Every Route Handler is wrapped in `withErrorHandling()` (`server/utils/withErrorHandling.ts`), which try/catches and calls `handleApiError()` | Route Handlers don't auto-forward errors; this wrapper reproduces the same status/code mapping produck-backend's `error.middleware.ts` had, in the same precedence order. |
| `cors()` + `CLIENT_URL` | Removed entirely | The frontend and the API are the same origin now — there's no cross-origin request left to configure. This is dead plumbing from the old two-server setup, not a feature. |
| `connectDatabase()` called once before `app.listen` | `connectDB()` (`server/config/db.ts`) caches the connection on `globalThis` and is called at the top of every controller | Next.js has no single "before the server starts" hook (especially in dev, where modules re-evaluate on hot reload) — this is the standard Next.js + Mongoose pattern for that. |
| `express-validator` running as Express middleware | The same validators, run directly against a `{ body }` object inside `auth.controller.ts` | express-validator only ever needed `req.body`, not a real Express app — running it standalone works identically without pulling in `express` itself. |

No new endpoints, fields, or validation rules were added. If you compare
`server/controllers/note.controller.ts` to the original
`produck-backend/src/controllers/note.controller.ts`, the logic reads almost
line-for-line the same — only the request/response objects changed shape.

## Authentication Architecture

This app originally carried its JWT in `localStorage` and sent it via a
custom `authtoken` header (that's what produck-backend expected, and what
the Next.js port initially preserved as-is). That was changed: the JWT now
lives in an **HttpOnly cookie**, so client-side JavaScript — including this
app's own — never touches it. JWT itself is unchanged: still
`jsonwebtoken`, still signed with the same payload, still non-expiring (see
"Non-expiring JWT" below). Only *where the browser keeps it and how it's
sent* changed.

```
Browser
   │
   │ HttpOnly cookie (browser attaches it automatically — no JS involved)
   ↓
Next.js Route Handler (src/app/api/**/route.ts)
   │
   ↓
requireAuth() — server/auth/session.ts
   │
   ↓
Controller — server/controllers/{auth,note}.controller.ts
   │
   ↓
Service — server/services/{auth,note}.service.ts
   │
   ↓
Mongoose model — server/models/{user,note}.model.ts
   │
   ↓
MongoDB
```

**Where the JWT is created**: `server/services/auth.service.ts`'s
`signToken()`, called by `signup()`/`login()` — unchanged from before this
change. What's different is what happens to the string it returns:
`server/controllers/auth.controller.ts`'s `signup`/`login` no longer put it
in the JSON response body. Instead they call
`setSessionCookie(res, authtoken)` (`server/auth/session.ts`) on the
`NextResponse` before returning it, and the response body is just
`{ success: true, data: null }`. The raw token never appears in anything
the client's JavaScript can read — not the response, not a header it could
inspect, nothing.

**Where the JWT is verified**: `requireAuth(req)` in `server/auth/session.ts`
— the same function every protected controller called before (just moved
from `requireAuth.ts`), now reading `req.cookies.get("produck_session")?.value`
instead of `req.headers.get("authtoken")`. Same `jwt.verify()` call, same
`ApiError(401, ..., "NO_TOKEN" | "INVALID_TOKEN")` on failure. Every note
controller function still calls it as its first line, unchanged.

**Where the cookie is created/cleared**: also `server/auth/session.ts` —
`setSessionCookie()` (called from `signup`/`login`) and
`clearSessionCookie()` (called from the new `logout` controller function).
Both just mutate `NextResponse.cookies`, which is how Next.js Route
Handlers set `Set-Cookie` headers; no cookie-parsing package needed.

**Cookie settings, and why each one:**

| Setting | Value | Why |
|---|---|---|
| `httpOnly` | `true` | The entire point — client-side JS (including an XSS payload) cannot read `document.cookie` and get the JWT out of it. This is the one setting that's non-negotiable for this migration. |
| `secure` | `true` in production, `false` in dev | A `Secure` cookie is only ever sent over HTTPS. Local dev runs on plain `http://localhost`, so forcing `Secure` there would silently break login in every dev environment; `process.env.NODE_ENV === "production"` is the standard conditional for this. |
| `sameSite` | `"lax"` | See "CSRF" below — `Lax` blocks the cookie from being attached to cross-site `POST`/`PATCH`/`DELETE` requests (the actual forgery vector) while still sending it on top-level GET navigations, so a link to this app from email/chat doesn't look logged-out on first click. `Strict` would also stop CSRF here but adds that minor UX cost for no extra protection, since this app has no legitimate cross-site caller either way. |
| `path` | `"/"` | The cookie has to reach every `/api/**` route; there's no narrower scope that makes sense here. |
| `maxAge` | ~400 days | Preserves the pre-existing "stay signed in until you explicitly log out" UX (the old `localStorage` token never expired either). This is a *cookie* lifetime, separate from the JWT's own lifetime — see below. |

**Why the client can't just read the JWT anymore**: that's the feature, not
a limitation to work around. `document.cookie` never contains it (`HttpOnly`
cookies are excluded from that API by design), so nothing in this
repository — and nothing an attacker could inject via XSS — can exfiltrate
it from the browser.

**How Route Handlers authenticate requests**: every protected controller
(`fetchUserDetails`, and all five in `note.controller.ts`) starts with
`const user = requireAuth(req)`. Since browsers attach cookies to
same-origin requests automatically, `src/lib/api/client.ts` doesn't attach
any auth header itself anymore — compare it to the version before this
change, which read a token from `localStorage` and set an `authtoken`
header on every request. That code is gone; `credentials: "same-origin"` is
the only auth-related line left in the fetch wrapper, and it's the default
behavior made explicit rather than something doing real work.

**How TanStack Query interacts with this**: nothing changed about *how*
queries/mutations work — `useNotes`, `useCreateNote`, etc. call `apiClient`
exactly as before, and the cookie rides along invisibly. The one place that
did change is `AuthProvider` (`src/providers/AuthProvider.tsx`): it used to
read the token via `useSyncExternalStore` watching `localStorage`; now there
is no client-readable token to watch, so it was rewritten to just always run
`useCurrentUser()` (`GET /auth/fetchuserdetails`) and treat a successful
response as "authenticated," a 401 as "not authenticated" — the *existing*
endpoint, reused, not a new one. `login()` no longer takes a token argument;
it just invalidates that query (the cookie was already set by the login
response itself, so this is "go check again," not "here's the value").

**How logout works**: an `HttpOnly` cookie cannot be cleared by client
JavaScript — `document.cookie = "produck_session=; ..."` simply does
nothing to it. So logout is now a real request: `POST /api/auth/logout`
(`server/controllers/auth.controller.ts`'s `logout`, no auth required —
clearing a cookie that may or may not exist is always safe) calls
`clearSessionCookie()`, and `AuthProvider.logout()` awaits that request
before dropping the cached `currentUser` query. This is the one new
endpoint this change adds, and it exists for exactly this reason — there
was no logout endpoint before because clearing `localStorage` needed no
server involvement.

**CSRF**: state-changing requests (`POST`/`PATCH`/`DELETE` on `/api/notes`,
`/api/auth/*`) are the requests a CSRF attack forges. `SameSite=Lax` already
excludes the session cookie from cross-site requests that aren't a
top-level navigation — that covers every realistic forgery vector here
(a malicious page's `fetch`, `XMLHttpRequest`, or auto-submitting `<form>`
targeting this API from another origin arrives with **no cookie at all**,
so `requireAuth` 401s it before it reaches any controller logic). This app
has exactly one legitimate caller of its API — its own same-origin
frontend — so there's no scenario `Lax` doesn't already cover, and no
separate CSRF token/middleware was added. That would become necessary if
this API ever needed to accept requests from a genuinely different origin
(a separate marketing site, a mobile app also using cookies, etc.) — it
doesn't today.

**Why not Auth.js/NextAuth**: the task was to change *where the existing
JWT lives*, not to replace it. produck-backend's `jsonwebtoken` +
`bcryptjs` mechanics, its validation rules, and its user model all still
work exactly as they did — introducing Auth.js would mean running two
authentication systems (or rewriting a working one for no functional gain)
just to reach for a library instead of the four lines of
`NextResponse.cookies` this actually needed.

**Non-expiring JWT**: still true after this change, deliberately — this
migration was scoped to *storage/transport*, not session lifetime, and
changing authentication semantics silently is worse than leaving a known
issue clearly documented. The implication: a JWT issued once stays valid
until that specific user logs out, cookie or no cookie — cookie-based
storage doesn't fix this, and this specific decision was confirmed rather
than assumed. **Recommended future improvement** (not implemented here):
add `expiresIn` to `jwt.sign()` in `server/services/auth.service.ts` (e.g.
`"7d"`) so a leaked/stolen token stops working on its own after that
window, independent of whether the affected user ever logs out. If you add
that, also shorten the cookie's `maxAge` in `server/auth/session.ts` to
match, and expect users to have to re-log-in after the token expires.

**Route protection — client-side guard vs. the real boundary**: cookies
*are* readable server-side, which means `(protected)/layout.tsx` could
become a Server Component doing something like:

```ts
// An alternative NOT implemented here — for comparison only.
export default async function ProtectedLayout({ children }) {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  const user = token && verifyToken(token);
  if (!user) redirect("/login");
  return <>{children}</>;
}
```

That would remove the loading-spinner flash this app currently shows for a
moment on every protected page load. It wasn't adopted here because it also
touches how `HomeActions`/`AppHeader` learn auth state, growing this change
beyond "move the token's storage" — worth knowing, not worth the extra
surface area for this change. **This app kept the existing shape**:
`AuthProvider` + `useAuth()` + a client-side `useEffect` redirect in
`(protected)/layout.tsx`, just now backed by a cookie-aware query instead of
`localStorage`.

Either way, the principle stays the same and is worth stating plainly:

> **The browser's authentication state is not the security boundary.**
> `(protected)/layout.tsx` redirecting an unauthenticated visitor is a UX
> nicety — nothing stops someone from calling `POST /api/notes` directly
> with `curl` and no cookie. What actually protects data is
> `requireAuth(req)` running inside every protected controller on the
> server, every time, regardless of what any page or layout does. The
> client-side guard exists so a legitimate user sees a login page instead
> of a stuck loading spinner — not to keep anyone out.

## Server vs. Client Components

- **Server Component** (the default in `app/`): renders on the server, ships
  no JavaScript to the browser for itself. Used for anything that's just
  markup or reads something server-side — `app/layout.tsx` (reads a theme
  cookie), every `page.tsx` in this app (static heading + delegates to a
  client component for the interactive part).
- **Client Component** (`"use client"` at the top of the file): needed the
  moment a component uses `useState`, `useEffect`, a Context, or a browser
  API. Every provider (`ThemeProvider`, `QueryProvider`, `AuthProvider`) is
  one, because Context/hooks only work on the client. Every form
  (`LoginForm`, `CreateNoteForm`, ...) is one, because TanStack Form and MUI
  inputs need interactivity.
- **The pattern used throughout this app**: a page (`notes/page.tsx`) stays
  a Server Component and renders a static heading, then delegates the
  actual data-fetching/interactive part to one client component
  (`NoteListSection`). This keeps the client JS bundle limited to the parts
  that truly need the browser — the same split the removed
  `app/example/page.tsx` demonstrated originally.
- **Auth and Server Components**: the JWT lives in an HttpOnly cookie, which
  *is* readable server-side — but `(protected)/layout.tsx` stays a Client
  Component anyway, checking auth state via a query instead of a server-side
  cookie read. See "Authentication Architecture" for why, and for the
  Server Component alternative this app deliberately didn't take.

## Forms

TanStack Form is used for all four real forms in this app (login, register,
create note, edit note) — no plain uncontrolled `<form>`s, no React Hook
Form, no Formik.

```
User types into a field
      ↓
MUI TextField (value / onChange / onBlur wired to TanStack Form's field state)
      ↓
TanStack Form field validator — a Zod schema (e.g. loginSchema.shape.email)
      ↓
form.handleSubmit() → onSubmit callback
      ↓
TanStack Query mutation (useLogin, useCreateNote, ...)
      ↓
Feature service (authService.login, noteService.createNote, ...)
      ↓
Existing backend
      ↓
MongoDB
```

- **Where forms live**: `features/auth/components/{LoginForm,RegisterForm}.tsx`
  and `features/notes/components/{CreateNoteForm,EditNoteForm}.tsx`. Compare
  any two of them — they follow the exact same shape: `useForm({
  defaultValues, onSubmit })` created directly in the component (no generic
  `<Form>` wrapper), one `form.Field` per input, one `form.Subscribe` for the
  submit button's disabled/loading state.
- **Where form schemas live**: `features/*/schemas/*.schema.ts`. They mirror
  the backend's own validation rules (see the comments in
  `auth.schema.ts`/`note.schema.ts`) but the backend remains authoritative —
  client-side validation is a UX convenience, not a security boundary.
- **TanStack Form vs. TanStack Query — responsibilities stay separate**:
  Form owns field values, field-level validation, and submitting state.
  Query owns the mutation itself, its pending/error state, and cache
  invalidation after success. A form's `onSubmit` calls a Query mutation;
  it never manages server state itself, and a mutation hook never manages
  field state.
- **Two kinds of errors, shown two different ways**: a *field* error (bad
  email format, password too short) comes from the Zod validator and
  renders under that one `TextField`. An *API* error (wrong password, email
  already exists) comes from the mutation's `error` and renders as one
  `Alert` above the submit button. They're never conflated.

## API / data flow, end to end

Since the API now lives inside this same app, `lib/api/client.ts` calls
relative paths (`/api/notes`, not a configurable base URL) — a request from
`NoteListSection` to a note in MongoDB goes:

```
NoteListSection (client component)
  → useNotes() (TanStack Query)
    → noteService.getNotes() (feature service)
      → apiClient.get("/notes") (the browser attaches the session cookie automatically)
        → src/app/api/notes/route.ts (Route Handler)
          → server/controllers/note.controller.ts
            → server/services/note.service.ts
              → server/models/note.model.ts (Mongoose)
                → MongoDB
```

The response then travels back up the same chain, getting validated by
`noteListSchema.parse(...)` in the service before TanStack Query caches it.

## Environment variables

Both variables are **server-only** — neither has a `NEXT_PUBLIC_` prefix, so
neither is ever sent to the browser. They're validated once in
`src/config/env.server.ts`, which imports the `server-only` package; that
import turns an accidental client-side import of this file into a build
error, so the boundary is enforced by tooling, not just convention.

| Variable | Used by | Purpose |
|---|---|---|
| `MONGODB_URI` | `server/config/db.ts` | MongoDB connection string. Same variable produck-backend used. |
| `JWT_SECRET` | `server/services/auth.service.ts`, `server/auth/session.ts` | Secret used to sign and verify JWTs. |

There is no `NEXT_PUBLIC_API_URL` (the old frontend had one). It's gone, not
just unused: the API is same-origin now, so `lib/api/client.ts` calls
relative paths directly — a configurable base URL has nothing left to
configure.

Copy `.env.example` to `.env.local` (git-ignored) and fill in real values —
never commit `.env.local`.

## Images and static assets

Plain static assets (a logo, favicon, icons that aren't from `@mui/icons-material`)
belong in **`public/`**, served from the site root — `public/logo.svg` is
reachable at `/logo.svg`. This app doesn't have any yet (`public/` is empty)
because nothing in the UI currently needs one beyond MUI's icon components.

The one exception to "static images go in `public/`" is an image tightly
coupled to one specific component (e.g. a decorative illustration only
`NoteCard` ever uses) — that can be colocated next to the component instead
and imported directly, so Next's image optimization can still process it
and it's obvious the asset has exactly one consumer. This app doesn't have
one of those either; if you add one, use Next's `<Image>` component rather
than a plain `<img>` so it gets automatic sizing/optimization.

## Development conventions

| Kind | Convention | Example |
|---|---|---|
| Components | `PascalCase.tsx` | `NoteCard.tsx` |
| Hooks | `useSomething.ts` | `useNotes.ts` |
| Schemas | `something.schema.ts` | `note.schema.ts` |
| Services | `something.service.ts` | `note.service.ts` |
| Utilities | `something.ts` | `formatDate.ts` |
| Route Handlers | `route.ts` inside the matching `app/api/**` folder | `app/api/notes/route.ts` |

- **Path aliases**: `@/*` → `src/*`, `@server/*` → `server/*` (only used from
  `src/app/api/**`, which is the one place allowed to reach into `server/`).
- **Barrels**: `features/auth/index.ts` and `features/notes/index.ts` are
  the public API of each feature — other code imports `@/features/notes`,
  not `@/features/notes/hooks/useNotes` directly, so a feature's internal
  file layout can change without breaking its callers. `components/ui`,
  `components/layout`, and `components/shared` deliberately have no
  barrel — they're small enough that a direct import is clearer.
- **No Redux/Zustand/MobX**: TanStack Query owns server state, React
  Context (`AuthProvider`/`ThemeProvider`) owns the small amount of global
  client state this app needs. No dependency injection, no repository
  classes — `apiClient` is a plain object of functions, not a class,
  because there's exactly one instance and nothing to inject.
- **Where to put your next feature**: create `features/<name>/` with the
  same shape as `features/notes/` (components, hooks, schemas, services,
  index.ts), add its pages under `src/app/(protected)/<name>/` if it needs
  auth, and — if it needs new backend behavior — add the model/service/
  controller under `server/` and a matching Route Handler under
  `src/app/api/<name>/`.
