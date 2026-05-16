# AI Resume Builder SaaS

Production-ready monorepo skeleton for an AI-powered resume builder SaaS.

## Stack

- Frontend: Angular 21 (`apps/web`) with responsive UI, live preview, drag/drop section planning, and TipTap-based editing plan.
- Backend: NestJS 11 REST API (`apps/api`).
- Database: PostgreSQL schema targeting AWS RDS.
- Payments: Razorpay test-mode/local stub by default, with backend signature verification planned.
- PDF export: Puppeteer exact-layout rendering from saved resume/template state.
- AI: Safe mock provider when `AI_API_KEY` is absent.
- Deployment: EC2 + Nginx documentation placeholders under `docs/deployment`.

## Local project path

`/Users/rndtesting/projects/resume-builder-saas`

## Monorepo layout

```text
apps/
  web/                  Angular frontend workspace package
  api/                  NestJS REST API workspace package
packages/
  shared/               Shared DTOs, enums, validation contracts
  templates/            Template metadata and 50-template registry plan
docs/
  architecture.md       Domain model and module boundaries
  github-publication-plan.md
  deployment/ec2-nginx.md
scripts/
  verify-repo.mjs       Bootstrap repository verification
```

## Package scripts plan

- `npm run dev`: start API and frontend during local development.
- `npm run dev:api`: run NestJS API in watch mode.
- `npm run dev:web`: run Angular dev server.
- `npm run build`: build all workspaces that define a build script.
- `npm run lint`: lint all workspaces that define a lint script.
- `npm run test`: run workspace test suites.
- `npm run db:migrate`: run API database migrations.
- `npm run db:seed`: seed local templates and test data.
- `npm run verify:repo`: validate required bootstrap files and workspace metadata.
- `npm run verify`: intended full quality gate after dependencies are installed.

## Setup

1. Install Node.js 22.12+ and npm 10+.
2. Copy `.env.example` to `.env` and keep local/test defaults unless real integration testing is required.
3. Install dependencies once implementation packages are expanded:
   `npm install`
4. Run the bootstrap verification:
   `npm run verify:repo`

Current local note: this machine has Node 18.12.0 and npm 8.19.2, which is below the planned Angular 21/NestJS 11/Puppeteer 25 development engine. Upgrade Node before installing/running the full app.

## Required product capabilities to preserve during implementation

- Canonical resume content remains independent of template layout selection.
- Users can switch templates without losing content.
- Form builder, advanced inline editor, direct template editing, drag/drop sections, rich text, undo/redo, and live preview must operate on the canonical resume model.
- The template package will hold a 50-template professional registry; templates render from normalized resume content.
- Razorpay charges ₹10 per PDF and verifies order/payment signatures on the backend.
- Puppeteer exports exact-layout PDFs from authenticated, versioned resume snapshots.

## GitHub publication status

Not published. QA approval is required before creating a public GitHub repository. See `docs/github-publication-plan.md`.

## Design assets

- `docs/design/ui-ux-system.md` — responsive landing, dashboard, builder UX, visual tokens, and interaction rules.
- `docs/design/resume-builder-flows.md` — route map and form/inline builder flow specs for Angular implementation.
- `docs/design/template-catalog.md` — human-readable 50-template catalogue across ATS-friendly, Modern, Creative, Minimal, and Executive categories.
- `docs/design/design-tokens.css` — starter app-level CSS custom properties.
- `docs/design/screenshot-github-asset-plan.md` — screenshot and GitHub asset capture plan.
- `packages/templates/src/index.ts` — machine-readable 50-template manifest registry for implementation.

## Screenshots

Screenshots are intentionally pending until the Angular UI is implemented. Place review screenshots in `screenshots/` when available.
