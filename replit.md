# Workspace

## Overview

FreelanceAI — A full-stack SaaS application with three AI tools for freelancers: Proposal Generator, Invoice Generator, and Cold Email Engine. Built with React + Vite + TypeScript + Tailwind CSS + Express + PostgreSQL + Drizzle ORM + Gemini AI.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React 19, Vite 7, Tailwind CSS v4, shadcn/ui components
- **Backend**: Express 5 API server
- **Database**: PostgreSQL + Drizzle ORM
- **AI**: Google Gemini 2.5 Flash via Replit AI Integrations
- **Auth**: JWT tokens (jsonwebtoken + bcryptjs), stored in localStorage
- **PDF**: jsPDF + jspdf-autotable
- **State**: Zustand
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── freelance-ai/       # React + Vite frontend (served at /)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   ├── db/                 # Drizzle ORM schema + DB connection
│   └── integrations-gemini-ai/ # Gemini AI integration
├── scripts/
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Database Schema

- `users`: id, email, password_hash, name, plan (free/pro), usage_this_month, usage_reset_month, created_at
- `history`: id, user_id, type, preview, content, created_at
- `templates`: id, user_id, name, type, content, created_at

## Auth Flow

- Register: POST /api/auth/register {email, password, name} → JWT
- Login: POST /api/auth/login {email, password} → JWT
- Token stored in localStorage as "freelanceai_token"
- Bearer token required for all /api/generate, /api/history, /api/templates

## API Routes

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- POST /api/generate (proposal|invoice|email)
- GET /api/history
- DELETE /api/history/:id
- GET /api/templates
- POST /api/templates
- DELETE /api/templates/:id

## Usage Limits

- Free users: 5 generations/month (tracked in users.usage_this_month)
- Monthly reset via usage_reset_month field compared to current month
- Pro users: unlimited (plan = "pro")

## Frontend Pages

- `/` — Landing page (hero, features, pricing)
- `/login` — Login/register toggle
- `/dashboard/proposal` — Proposal Generator
- `/dashboard/invoice` — Invoice Generator + PDF download
- `/dashboard/email` — Cold Email Engine
- `/dashboard/history` — Generation history
- `/dashboard/templates` — Saved templates
- `/dashboard/settings` — User settings + upgrade prompt

## Environment Variables

- `AI_INTEGRATIONS_GEMINI_BASE_URL` — Set by Replit AI Integrations
- `AI_INTEGRATIONS_GEMINI_API_KEY` — Set by Replit AI Integrations
- `DATABASE_URL` — PostgreSQL connection string (auto-set by Replit)
- `JWT_SECRET` — Optional (defaults to dev secret if not set)
- `PORT` — Set by Replit per artifact

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all lib packages as project references.

- `pnpm run typecheck:libs` — builds composite libs
- `pnpm run typecheck` — full workspace typecheck
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API client from OpenAPI

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server with auth, generate, history, and template routes.

### `artifacts/freelance-ai` (`@workspace/freelance-ai`)

React + Vite frontend. All pages, components, and hooks.

### `lib/integrations-gemini-ai` (`@workspace/integrations-gemini-ai`)

Gemini AI client wrapper via Replit AI Integrations proxy.
