# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Status

Early-stage scaffold. The directory structure and conventions below are in place, but most
feature/util/component files are empty placeholders waiting to be filled in. Follow the existing
structure when adding code rather than introducing new top-level patterns.

## Commands

- `npm run dev` — start Vite dev server (port from `VITE_PORT` in `.env`, default 3000)
- `npm run build` — production build
- `npm run preview` — serve the production build
- `npm run lint` — ESLint over the repo

Node version is pinned in `.nvmrc` (`v24.16.0`); use `nvm use`. No test runner is configured yet.

## Architecture

React 19 SPA built with Vite, Tailwind CSS v4, and React Router v7 (data-router-free `<Routes>`).
The **React Compiler is enabled** (`babel-plugin-react-compiler` via `@vitejs/plugin-react` +
`@rolldown/plugin-babel` in [vite.config.js](vite.config.js)) — do not hand-add `useMemo`/`useCallback`
for compiler-handled memoization; write idiomatic React and let the compiler optimize.

Layering (each layer has a dedicated path alias — see below):

- `src/app` — composition root. [App.jsx](src/app/App.jsx) wires `BrowserRouter` + i18n; [routes.jsx](src/app/routes.jsx)
  builds the route tree from a `routes` array of `{ path, layout, component, children }` objects.
  **Routes are registered by editing this array**, not by scattering `<Route>` JSX.
- `src/core` — app infrastructure: `api/` (axios service layer + `API_ENDPOINTS` map), `config/`
  (`paths.js` defines the `PATHS` constant consumed by routes; `i18n/` config + locale JSON).
- `src/features/<name>` — feature modules (`home`, `auth`, `mini-game`, `events`, `auction`, `popups`),
  each with its own `components/`, `pages/`, `store/` (Zustand) as needed. Keep feature code inside its
  folder; cross-feature sharing goes through `src/shared` or `src/core`.
- `src/shared` — cross-cutting `components/`, `hooks/`, `utils/`, `styles/`.
- `src/layouts` — route layout shells (e.g. `AppLayout` renders chrome + `<Outlet />`).

### Conventions

- **Always import via path aliases**, never deep relative paths. Aliases are defined in BOTH
  [vite.config.js](vite.config.js) (runtime) and [jsconfig.json](jsconfig.json) (editor) — keep them in
  sync when adding one. Available: `@`, `@app`, `@core`, `@api`, `@config`, `@layouts`, `@assets`,
  `@shared`, `@hooks`, `@utils`, `@styles`, `@shared_components`, `@features`.
- New routes: add a `PATHS` entry in [paths.js](src/core/config/paths.js), then a route object in
  [routes.jsx](src/app/routes.jsx).
- New API calls: define the URL in `API_ENDPOINTS` ([endpoints.js](src/core/api/endpoints.js)) and the
  request function in [service.js](src/core/api/service.js).
- **i18n is mandatory for user-facing text.** Default and fallback language is `my` (Burmese), with `en`
  as the secondary locale; add keys to both `src/core/config/i18n/locales/{my,en}.json`.
- State management is Zustand (per-feature `store/` — see "Zustand stores" below); server state uses
  `@tanstack/react-query`; forms use `react-hook-form` + `zod`.
- Tailwind v4 is configured through the Vite plugin (no `tailwind.config.js`); style with utility classes.

Note: many existing source comments are written in Vietnamese.

### Zustand stores

One store per feature at `src/features/<name>/store/index.js`, exported as `use<Feature>Store`. See
[home store](src/features/home/store/index.js) for the canonical template.

- Define an `initialState` object and spread it into `create()` so a `reset()` action can restore it.
- Colocate **actions inside the store**; keep them pure state transitions. Do not call APIs from actions —
  fetch with React Query in components/hooks, then push results in via a setter.
- Use functional updates (`set((state) => ...)`) whenever next state depends on previous.
- **Consumers select narrow slices**: `useHomeStore((s) => s.banners)`. Calling `useHomeStore()` with no
  selector subscribes to the whole store and re-renders on every change — avoid it. For multi-field
  selections that return a new object, use `useShallow` from `zustand/react/shallow`.
- Need persistence? Wrap with `persist` from `zustand/middleware` (available) and route storage through
  `@utils/localStorage`.
