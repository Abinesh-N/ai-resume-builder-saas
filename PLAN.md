# Recovery Integration Plan: AI Resume Builder SaaS

> For Hermes: execute inside /Users/rndtesting/projects/resume-builder-saas. Produce one durable monorepo artifact only; do not create or push a GitHub repository until a later QA task explicitly approves publication.

Goal: recover the project by integrating bootstrap, design/templates, backend, frontend, documentation, and verification into a single production-ready monorepo at /Users/rndtesting/projects/resume-builder-saas.

Architecture: npm workspaces own apps/api, apps/web, packages/shared, and packages/templates. The shared package defines DTOs, route constants, PDF pricing, and content-preserving template helpers consumed by both NestJS and Angular. The API uses safe local/mock defaults for auth, Razorpay, PDF, and AI; production deployment documentation describes RDS/PostgreSQL, Nginx, and secret handling.

Tech Stack: Angular 21 metadata and build config, NestJS 11 REST API, TypeScript NodeNext, node:test checks, PostgreSQL/RDS schema docs, Razorpay HMAC verification, Puppeteer-ready PDF export service, TipTap-ready frontend editor boundaries, Docker Compose local PostgreSQL.

---

## Task 1: Inspect and preserve prior handoffs

Objective: confirm the recovery inputs and current durable monorepo state.

Files:
- Read: kanban tasks t_810ae4d3, t_6e067905, t_a1734867, t_e2601a4a, t_94f1fd2b, t_8dd0796d
- Read: /Users/rndtesting/.hermes/hermes-agent/.worktrees/t_7d7a9e27/reports/resume-builder-technical-brief.md
- Inspect: /Users/rndtesting/projects/resume-builder-saas

Steps:
1. Verify existing project is the Resume Builder SaaS, not Hermes Agent.
2. Confirm apps/api, apps/web, packages/shared, packages/templates, docs/design, .env.example, README, docker-compose.yml, and deployment docs exist.
3. Record QA blockers in DECISIONS.md/docs/verification.md if needed.

## Task 2: Fix API contract regressions with tests first

Objective: make guarded backend controllers use authenticated user identity, unique payment orders, and entitlement-checked PDF exports.

Files:
- Modify: apps/api/src/auth/*.ts
- Modify: apps/api/src/resumes/*.ts
- Modify: apps/api/src/payments/*.ts
- Modify: apps/api/src/pdf/*.ts
- Test: apps/api/src/**/*.spec.ts

TDD steps:
1. Run API tests and observe failures from missing user-aware resume service methods and non-unique order IDs.
2. Implement minimal service/controller fixes.
3. Re-run npm run test --workspace apps/api and npm run build --workspace apps/api.
4. Commit as feat: harden api identity and payment contracts.

## Task 3: Normalize workspace test scripts

Objective: make root npm run test pass reliably on shell environments that do not expand ** globs.

Files:
- Modify: packages/shared/package.json
- Modify: packages/templates/package.json
- Modify: apps/web/package.json if needed
- Optionally add shallow tests for packages/templates

Steps:
1. Reproduce the package test failure from node --test dist/**/*.test.js.
2. Replace fragile glob patterns with shell-portable dist/*.test.js or build-only script where a workspace has no tests.
3. Run focused package tests, then root npm run test.
4. Commit as test: make workspace test scripts portable.

## Task 4: Final integration verification and documentation

Objective: record exact local verification outputs and produce a review-ready recovery handoff.

Files:
- Modify: README.md
- Modify: DECISIONS.md
- Modify: docs/verification.md
- Use: git diff --check and secret scan commands

Steps:
1. Run install/lockfile check if necessary.
2. Run npm run verify:repo, npm run lint, npm run test, npm run build, git diff --check, and a basic secret grep.
3. Update docs/verification.md with exact command results and limitations.
4. Commit as docs: record recovery verification.
5. Add kanban comment with local path, branch, commit SHA, tests, files changed, and limitations; block review-required for QA rather than publishing.
