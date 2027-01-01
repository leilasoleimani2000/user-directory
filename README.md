# User Directory

A small user directory built with Next.js. You can browse users, search by name
or email, filter by status and move between pages.

## 1. Overview

### Features

- User list loaded from a mock API
- Search by name or email
- Filter by active / inactive status
- Pagination
- Search, filter and page are kept in the URL
- Loading, error and empty states
- Previous requests are cancelled when the search or filters change
- Monorepo with a shared users package
- CI on GitHub Actions

### Tech stack

- Next.js 16 (App Router), React 19
- TypeScript
- pnpm workspaces + Turborepo
- TanStack Query
- Zod
- Tailwind CSS 4
- ESLint, Prettier
- GitHub Actions

## 2. Prerequisites

- Node `>=24.13.1`
- pnpm `12.23.0`. Run `corepack enable` once and the right version is picked
  from the `packageManager` field in `package.json`.

## 3. Getting started

```bash
git clone https://github.com/leilasoleimani2000/user-directory.git
cd user-directory
pnpm install
pnpm dev
```

Open http://localhost:3000.

## 4. Environment variables

| Variable                   | Used on | Default | Description                                        |
| -------------------------- | ------- | ------- | -------------------------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL` | Client  | `/api`  | Base URL for the users API                         |
| `NEXT_PUBLIC_PAGE_SIZE`    | Client  | `10`    | Number of users per page                           |
| `MOCK_API_DELAY_MS`        | Server  | `400`   | Fake delay for the mock API in ms (`0` = no delay) |

`.env.local` is optional because all the variables have default values.
To change a value, copy the example file and edit it:

```bash
cp apps/web/.env.example apps/web/.env.local
```

```
apps/web/src/config/env/
├── client.ts   → clientEnv { apiBaseUrl, pageSize }   (NEXT_PUBLIC_* only)
└── server.ts   → serverEnv { mockApiDelayMs }         (import "server-only")
```

`MOCK_API_DELAY_MS` is listed under `env` in `turbo.json`, so changing it
invalidates the Turbo cache.

I keep client and server environment variables in separate files.
Client variables can be used in the browser, but server variables
should stay private.

I also use Zod to check environment variables. If a value is wrong, the build
stops with an error:

```bash
NEXT_PUBLIC_PAGE_SIZE=abc pnpm build
# Error: Invalid client environment variables:
# ✖ Invalid input: expected number, received NaN
```

## 5. Scripts

Run from the repo root:

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `pnpm dev`          | Start the dev server                         |
| `pnpm build`        | Production build                             |
| `pnpm start`        | Build, then start the production server      |
| `pnpm lint`         | ESLint in every package                      |
| `pnpm typecheck`    | TypeScript check in every package            |
| `pnpm format`       | Format all files with Prettier               |
| `pnpm format:check` | Check formatting without changing files (CI) |

## 6. Monorepo structure

```
apps/
  web/             Next.js app (@repo/web)
packages/
  users/           user schemas, types and API client (@repo/users)
  tsconfig/        shared TypeScript configs (@repo/tsconfig)
  eslint-config/   shared ESLint configs (@repo/eslint-config)
```

- I grouped related code in the same package. For example,
  the users package contains user types, schemas and the API client.
- I didn't add a `shared/utils` package because I didn't need one
  for this project.
- Env config belongs to each app, not to a shared package. Every app has its
  own variables (for example, an `admin` app could have an `ADMIN_SECRET_KEY`
  that `web` should never see).
- `@repo/users` doesn't read `process.env`. The app passes the value in through
  its own facade:
  `createUsersClient({ baseUrl: clientEnv.apiBaseUrl })`
- To add a new app (for example, an admin panel), I can create it under `apps/` and reuse `@repo/users`, `@repo/tsconfig` and `@repo/eslint-config`. A new domain (for example, orders) can have its own package, like `users`.

## 7. Architecture & decisions

- **Package manager: pnpm.** I chose pnpm because it works well with workspaces and makes it easy to manage packages in one repository.

- **Monorepo: pnpm workspaces + Turborepo.** pnpm manages the packages, and Turborepo helps run tasks like build and lint. I didn't use Nx because it felt like too much for one app and three packages.

- **Framework: Next.js.** I used Next.js because I have worked with it before. I also used Route Handlers to create a mock API. Vite + React would also work, but I'd need a separate mock server.

- **State management: URL + TanStack Query.** Search, filters and pagination are stored in the URL, so they stay after refresh and can be shared. TanStack Query handles API requests and caching. I didn't use Zustand or Context because I didn't need any other global state.

- **Styling: Tailwind CSS.** I used Tailwind because it makes writing styles and responsive layouts easier. CSS Modules was another option, but Tailwind is faster for building small UIs.

- **Cache Components: disabled.** I don't need this feature because the data is fetched on the client.

- **Data flow.** The URL values go to `useUsersUrlState`, then to `useUsersQuery` and the API client. The client sends a request to `/api/users`. Zod checks the response before it is used in the UI.

- **Race conditions.** Query keys are different when search, status or page changes. I pass the AbortSignal from TanStack Query to fetch, so old requests can be cancelled when they are no longer needed. I use `placeholderData: keepPreviousData` to keep the old list visible while loading a new page. Search has a 300 ms debounce to avoid sending a request for every key press.

- **Zod schemas.** I use one schema for URL parameters and another one for API responses. The query schema has default values and converts string values like `"2"` to numbers. The response schema checks the data returned by the API.

- **Mock API.** I created the API using a Next.js Route Handler. It uses mock data and has a configurable delay to simulate a real API request.

- **Folder structure.** I grouped files by feature. For example, files related to users are inside `features/users/`.

- **Accessibility.** I added labels to inputs, loading and error messages, focus styles and ARIA attributes to make the app easier to use with a keyboard and screen readers.

## 8. CI

GitHub Actions runs on every push to `main` and on every pull request. Steps:

- Installs dependencies using `pnpm install --frozen-lockfile`.
- Checks code formatting with `pnpm format:check`.
- Runs ESLint with `pnpm lint`.
- Checks TypeScript types with `pnpm typecheck`.
- Builds the project with `pnpm build`.

It uses Node.js 24 and the pnpm version from `packageManager`. The environment variables are also set in the workflow. If a value is invalid, the build fails.

## 9. Known limitations & improvements

- **No tests yet.** I'd start with Vitest for the schemas and the API route,
  then Playwright for the search/filter flow.
- **Mock data only.** The app currently uses mock data.
  Later, I can connect it to a real API by changing the API base URL.
- **Out-of-range pages** (`?page=99`) show an empty page with a
  "Go to first page" button. Redirecting to the last page would be nicer.
- **ESLint peer warning.** `eslint-plugin-react`, `jsx-a11y` and `import`
  (used by `eslint-config-next`) declare ESLint ≤9 as a peer; this repo uses
  ESLint 10. Lint works fine; the warning goes away once they add support.
- **No dark mode.**

## 10. AI usage

I used Claude (Claude Code) as a mentor and reviewer.

What I wrote myself: the workspace setup (`pnpm-workspace.yaml`, root
`package.json`, `.gitignore`), the Zod schemas, the API client, the UI
components and hooks, and the CI steps. Claude checked my code and helped me find and fix some problems.

What Claude wrote or changed directly: the shared `tsconfig` and ESLint
configs, the Prettier setup, the `start` / `passThroughEnv` settings in
`turbo.json`, and a few fixes (the wrong `next/router` import, the missing
`globals.css` import, `aria-disabled` in pagination, and moving URL state
into a hook).

I also used it to understand pnpm workspaces and Turborepo before writing
`turbo.json`, and checked options like `^build` and `outputs` in the docs.

How I checked the output:

- Ran `pnpm lint`, `pnpm typecheck` and `pnpm build` after every change.
- Checked the Network tab in the browser to see how old requests are handled.
- Installed and built from a fresh clone.
- CI runs the same checks on every push.
- Checked config options against the official docs (see References).

## 11. References

- [Turborepo: TypeScript guide](https://turborepo.com/docs/guides/tools/typescript)
- [Turborepo: basic example](https://github.com/vercel/turborepo/tree/main/examples/basic)
- [TypeScript: tsconfig reference](https://www.typescriptlang.org/tsconfig)
- [Next.js: TypeScript](https://nextjs.org/docs/app/api-reference/config/typescript)
- [pnpm: Workspaces](https://pnpm.io/workspaces)
- [pnpm: Filtering](https://pnpm.io/filtering)
- [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview)
- [Zod](https://zod.dev)
