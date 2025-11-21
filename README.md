# React User Manager

Single-page React app for exploring user CRUD flows. It bootstraps with Vite + TypeScript, fetches seed data from JSONPlaceholder, and layers in polished UI/UX touches (Tailwind styling, motion, toasts) to make managing users feel delightful.

## Features
- Search by name/email with instant filtering and pagination for large datasets
- Create/edit users in a modal backed by React Hook Form + Zod validation
- Delete confirmation dialog and toast notifications for all CRUD operations
- Global state powered by a lightweight context/reducer setup—no external store needed
- Responsive layout with gradients, glassmorphism, and smooth Framer Motion transitions

## Tech Stack
- React 18 + TypeScript
- Vite development/build tooling
- Tailwind CSS + PostCSS
- React Hook Form, Zod, @hookform/resolvers
- Framer Motion, React Toastify, React Icons

## Getting Started
Prerequisites: Node.js 18+ and npm.

```bash
git clone <repo-url>
cd Project
npm install
npm run dev
```

Open the printed localhost URL (default `http://localhost:5173`) to use the app. Use `npm run build` for production-ready bundles and `npm run preview` to serve the built output locally.

## Available Scripts
| Command        | Description                          |
| -------------- | ------------------------------------ |
| `npm run dev`  | Start Vite dev server with HMR       |
| `npm run build`| Bundle for production (./dist)       |
| `npm run preview` | Serve the production bundle       |

## Key Files
```text
src/
├─ App.tsx                 # Shell layout, search bar, user table
├─ api.ts                  # Fetch + normalize JSONPlaceholder users
├─ context/UserContext.tsx # Global state, reducer, effects
├─ components/
│  ├─ UserTable.tsx        # CRUD table, pagination, dialogs
│  ├─ UserFormModal.tsx    # Hook-form modal with Zod validation
│  ├─ SearchBar.tsx        # Gradient search input
│  ├─ ConfirmDialog.tsx    # Animated delete confirmation
│  └─ Pagination.tsx       # Simple button-based pager
├─ utils/validators.ts     # Shared form schema & types
└─ index.css               # Tailwind entry + custom tokens
```

## Data Flow
1. `UserProvider` loads users from JSONPlaceholder at startup and exposes `{ state, dispatch }`.
2. `UserTable` consumes context state, applies filtering/pagination, and dispatches CRUD actions.
3. `UserFormModal` handles form validation and passes sanitized payloads back to the table.
4. Toasts and dialogs provide user feedback for every mutation.

## Ideas for Expansion
- Persist newly created/edited users to a backend or local storage
- Add role-based fields, avatars, or bulk actions
- Write unit/component tests (React Testing Library, Vitest) for reducer and forms
- Integrate TanStack Query or SWR for real API mutations

Enjoy customizing the manager to match your workflow!

