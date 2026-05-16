# Integration Plan: AI Resume Builder SaaS

> For Hermes: execute directly in this repository with TDD where behavior changes are introduced. Keep commits reviewable and do not publish to GitHub before QA approval.

Goal: integrate the existing design/template assets with a coherent Angular + NestJS + PostgreSQL monorepo that can be linted, tested, built, and reviewed locally.

Architecture: keep canonical resume content in shared TypeScript contracts and let templates reference content by section keys so switching templates never mutates resume data. The NestJS API will expose auth, user, resume, template, payment, AI, and PDF endpoints backed by PostgreSQL-ready SQL migrations and safe mock defaults. The Angular app will consume the same contracts, provide form editing plus inline preview editing, and document screenshots/assets when browser capture is not yet available.

Tech Stack: npm workspaces, Angular latest package metadata, NestJS REST API, PostgreSQL SQL schema, Razorpay signature verification, Puppeteer PDF service, TipTap dependency placeholders, Jest/TypeScript tests, Docker Compose for local PostgreSQL.

---

## Task 1: Normalize repository integration docs and environment setup

Objective: provide root-level local setup, Docker/PostgreSQL defaults, env examples, deployment docs, and asset references.

Files:
- Modify: `README.md`
- Modify: `.env.example`
- Create/modify: `docker-compose.yml`
- Modify: `docs/deployment/ec2-nginx.md`
- Create: `docs/screenshots/README.md`

Steps:
1. Write/update docs and config placeholders without production secrets.
2. Verify `npm run verify:repo` still passes.
3. Commit as `docs: integrate deployment and setup docs`.

## Task 2: Add shared API contracts and template compatibility helpers

Objective: define the frontend/backend contract for users, resumes, templates, payments, AI assistance, and PDF exports.

Files:
- Modify: `packages/shared/src/index.ts`
- Create/modify: `packages/shared/src/index.test.ts`
- Modify: `packages/shared/package.json`

TDD steps:
1. Add tests proving template switching preserves canonical resume content and API contract paths match backend routes.
2. Run the shared test and verify it fails before implementation.
3. Implement types/helpers/constants.
4. Run shared tests and full workspace test where feasible.
5. Commit as `feat: add shared resume API contracts`.

## Task 3: Implement NestJS API source with safe local services

Objective: add a buildable/testable NestJS API with auth/users/resumes/templates/payments/PDF/AI modules and PostgreSQL schema assets.

Files:
- Create: `apps/api/src/**`
- Create: `apps/api/test/**` or `apps/api/src/**/*.spec.ts`
- Modify: `apps/api/package.json`
- Create: `apps/api/tsconfig.json`, `apps/api/tsconfig.build.json`, `apps/api/jest.config.cjs`, `apps/api/eslint.config.mjs`
- Create: `apps/api/database/schema.sql`, `apps/api/database/seed.sql`

TDD steps:
1. Add tests for Razorpay signature verification, mock AI fallback, resume template switching, and route registry.
2. Verify tests fail before source exists.
3. Implement minimal services/controllers to pass.
4. Run API lint/test/build.
5. Commit as `feat: add nest api integration`.

## Task 4: Implement Angular app source and UI contract integration

Objective: create a buildable Angular app skeleton with landing, dashboard, builder, template gallery, live preview, payment/export flow, and responsive styles using design tokens.

Files:
- Create: `apps/web/src/**`
- Create: Angular config files (`angular.json`, `apps/web/tsconfig*.json` as needed)
- Modify: `apps/web/package.json`

TDD/verification steps:
1. Add unit tests or TypeScript checks for API client URL construction and content-preserving template selection.
2. Verify the test/check fails before implementation.
3. Implement components/services/styles.
4. Run web lint/test/build where feasible.
5. Commit as `feat: add angular resume builder app`.

## Task 5: Final integration verification and review handoff

Objective: verify the monorepo, record outputs, and hand off for human QA review without publishing.

Files:
- Modify: `README.md`
- Modify: `DECISIONS.md`
- Create/modify: `docs/verification.md`

Steps:
1. Run `npm install` if dependencies are missing or stale.
2. Run `npm run verify:repo`, `npm run lint`, `npm run test`, and `npm run build`; record exact outputs or blockers.
3. Run `git diff --check` and inspect `git status --short`.
4. Commit final docs as `docs: record integration verification`.
5. Add a kanban review-required comment with changed files, tests run, diff path, and decisions, then block for QA review.
