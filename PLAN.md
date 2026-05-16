# Bootstrap Plan: AI Resume Builder SaaS

## Scope
Create a local monorepo scaffold for a production-ready AI-powered Resume Builder SaaS using Angular latest frontend, NestJS REST API backend, PostgreSQL/AWS RDS target, Razorpay payments, Puppeteer PDF export, and TipTap rich editing.

## Deliverables
1. Initialize a standalone git repository at `/Users/rndtesting/projects/resume-builder-saas`.
2. Add npm workspaces for `apps/web`, `apps/api`, `packages/shared`, and `packages/templates`.
3. Add root package scripts for install, lint, test, build, format, dev, db, and verification workflows.
4. Add `.gitignore`, `.env.example`, README skeleton, architecture notes, and deployment placeholders.
5. Scaffold minimal Angular and NestJS package metadata without embedding production secrets.
6. Capture GitHub publication readiness and auth remediation without publishing.
7. Run basic verification on repository metadata and commit each logical unit of work.

## Constraints
- Do not publish to GitHub before QA approval.
- Do not use real production secrets.
- External AI and Razorpay integrations must default to safe mock/test-mode behavior unless keys are supplied.
- Preserve resume content independently from templates so switching templates does not mutate canonical resume data.

## Acceptance Checks
- `npm run verify:repo` passes locally.
- Git repository has clean, reviewable commits.
- README documents structure, scripts, local setup, env defaults, GitHub publication plan, and known local prerequisites.
