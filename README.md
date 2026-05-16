# AI Resume Builder SaaS

Production-ready monorepo for an AI-powered resume builder SaaS using Angular, NestJS, PostgreSQL/RDS, Razorpay payment verification, Puppeteer-ready PDF export, TipTap-ready editing dependencies, and a 50-template professional catalogue.

## Features

- Angular 21 frontend with landing page, dashboard cards, builder workspace, live preview, template gallery, responsive CSS, and form/inline editing modes.
- Canonical resume model shared by frontend and backend so switching templates preserves user-entered content.
- Drag/drop-ready section ordering controls and undo/redo-friendly state boundaries.
- 50 professional templates across ATS-friendly, Modern, Creative, Minimal, and Executive categories.
- NestJS REST API modules for Auth, Users, Resume, Templates, Payments, PDF, and AI assistance.
- PostgreSQL schema for required tables: `users`, `resumes`, `templates`, and `payments`.
- Razorpay ₹10/PDF order response and backend HMAC signature verification.
- Puppeteer-ready exact-layout PDF export service shell.
- Safe mock AI provider when `AI_API_KEY` is blank.
- Docker Compose local PostgreSQL and EC2 + Nginx + RDS deployment documentation.

## Architecture

```text
apps/
  web/                  Angular frontend application
  api/                  NestJS REST API
packages/
  shared/               DTOs, API endpoint constants, resume content helpers
  templates/            50-template manifest registry
docs/
  architecture.md       Domain model and module boundaries
  deployment/ec2-nginx.md
  design/               UI/UX, tokens, flows, screenshot plan, template catalogue
  screenshots/          README and expected screenshot placeholders
scripts/
  verify-repo.mjs       Repository structure verification
```

Core rule: `ResumeDocument.content` and `ResumeDocument.basics` are the source of truth. Template switching only updates `templateId` and template metadata; it never mutates canonical resume content.

## Local setup

Prerequisites:

- Node.js 22.12+ and npm 10+.
- Docker Desktop or a local PostgreSQL 16 instance.

Commands:

```bash
cp .env.example .env
npm install
docker compose up -d postgres
npm run verify:repo
npm run build --workspace packages/shared
npm run build --workspace packages/templates
npm run dev:api
npm run dev:web
```

The frontend runs at `http://localhost:4200`; the API runs at `http://localhost:3000`.

## Environment variables

Use `.env.example` for safe local defaults. Important variables:

- `DATABASE_URL` — local PostgreSQL or AWS RDS URL.
- `DB_SSL` — set `true` for RDS production SSL.
- `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` — local placeholders only; use a secret manager in production.
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` — test/live keys kept out of git.
- `PDF_PRICE_INR=10` — required PDF export price.
- `AI_PROVIDER=mock`, `AI_API_KEY=` — blank key uses deterministic mock suggestions.
- `PUPPETEER_EXECUTABLE_PATH` — optional Chromium path for production PDF rendering.

## Scripts

Root scripts:

- `npm run dev` — start API and frontend together.
- `npm run dev:api` — NestJS API watch mode.
- `npm run dev:web` — Angular dev server.
- `npm run lint` — TypeScript checks across workspaces.
- `npm run test` — workspace unit tests.
- `npm run build` — workspace builds.
- `npm run verify:repo` — repository structure/env verification.
- `npm run verify` — structure, lint, test, and build gate.

Workspace scripts:

- `npm run test --workspace packages/shared` — shared contract tests.
- `npm run test --workspace apps/api` — API service/route tests.
- `npm run test --workspace apps/web` — frontend state helper tests.
- `npm run build --workspace apps/web` — local web production artifact build to `dist/apps/web/browser`.

## API/frontend contracts

The frontend and backend both consume `@resume-builder/shared`:

- `API_ENDPOINTS` defines route paths for auth, users, resumes, templates, payments, PDF, and AI.
- `applyTemplateSelection()` preserves resume content while switching layouts.
- `PDF_PRICE_INR` is fixed at `10`.
- `AiAssistRequest`, `VerifyPaymentRequest`, and PDF DTOs are shared between apps.

## Screenshots/assets

Creative and screenshot planning assets:

- `docs/design/ui-ux-system.md`
- `docs/design/resume-builder-flows.md`
- `docs/design/template-catalog.md`
- `docs/design/design-tokens.css`
- `docs/design/screenshot-github-asset-plan.md`
- `docs/screenshots/README.md`

Browser screenshots were not captured in this CLI worker run. QA should launch `npm run dev:web`, capture the planned screenshots, and store them under `docs/screenshots/` before public GitHub publication.

## Deployment

See `docs/deployment/ec2-nginx.md` for the EC2 + Nginx reverse proxy + Angular static build + NestJS API + RDS deployment guide.

High-level flow:

1. Build `packages/shared`, `packages/templates`, `apps/api`, and `apps/web`.
2. Serve `dist/apps/web/browser` from Nginx.
3. Run `apps/api/dist/main.js` behind `/api` with systemd/PM2.
4. Apply `apps/api/database/schema.sql` to RDS PostgreSQL.
5. Configure production secrets outside git.

## Verification status

Recorded in `docs/verification.md`.

Latest successful focused checks during integration:

- `npm run test --workspace packages/shared` — 1 Node test file passed.
- `npm run test --workspace apps/api` — 6 Node test files passed.
- `npm run test --workspace apps/web` — 1 Node test file passed.
- `npm run test --workspace packages/templates` — 1 Node test file passed, covering the 50-template catalogue.
- `npm run build --workspace apps/web` — passed via TypeScript artifact build on local Node 18; Angular CLI dev server still requires the documented Node 22 engine.

## GitHub publication status

This repository was published publicly by explicit user override before technical QA approval. QA is **NOT APPROVED**: the latest QA pass reported an API startup blocker (`Nest UnknownDependenciesException` for a `PaymentService` dependency). Treat the public repository as a user-approved publication snapshot, not as a production-ready or QA-certified release.

See `docs/github-publication-plan.md` for publication context and follow-up checks.
