# Decisions

## 2026-05-16: Monorepo shape
Use npm workspaces with `apps/web`, `apps/api`, `packages/shared`, and `packages/templates` so Angular, NestJS, shared contracts, and template metadata can evolve independently while sharing one repository and quality gate.

## 2026-05-16: Content/template separation
Store canonical resume content independently from template layout configuration. Template switching must only change rendering metadata and must not mutate user-entered resume content.

## 2026-05-16: External integrations default safe
Razorpay and AI provider configuration must use test/mock behavior locally unless explicit keys are supplied. No production secrets are committed.

## 2026-05-16: GitHub publication deferred
Do not publish the repository until QA approves. Current machine is missing the `gh` CLI, so publication also requires GitHub CLI installation and authentication.

## 2026-05-16: Shared contracts are the app boundary
Both Angular and NestJS consume `@resume-builder/shared` for API route constants, DTOs, PDF price, and template-switching helpers to prevent frontend/backend drift.

## 2026-05-16: Browser screenshots deferred to QA
The CLI worker verified Angular with tests/builds but did not launch a browser capture session. Screenshot placeholders and capture requirements live in `docs/screenshots/README.md` and `docs/design/screenshot-github-asset-plan.md`.

## 2026-05-16: Local web build fallback
The monorepo preserves the documented Node.js 22.12+ engine for Angular 21 and Puppeteer 25, but the recovery host only has Node.js 18.12.0. To keep local verification runnable, `apps/web` uses a TypeScript artifact build for `npm run build`; Angular CLI dev/serve workflows still require the documented Node engine.
