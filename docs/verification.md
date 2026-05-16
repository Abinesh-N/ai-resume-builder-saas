# Verification Log

Recovery verification command run from `/Users/rndtesting/projects/resume-builder-saas` on local Node.js `v18.12.0` / npm `8.19.2`:

```bash
set -e
node --version
npm --version
npm install --package-lock-only --ignore-scripts
npm run verify:repo
npm run lint
npm run test
npm run build
git diff --check
git grep -n -I -E '(sk_live|rzp_live|AKIA[0-9A-Z]{16}|-----BEGIN (RSA|OPENSSH|EC|DSA) PRIVATE KEY-----|ghp_[A-Za-z0-9_]{36}|AIza[0-9A-Za-z_-]{35})' -- ':!package-lock.json' ':!node_modules'
git status --short
```

Result: passed.

Breakdown:

- `npm install --package-lock-only --ignore-scripts` — passed; npm emitted expected `EBADENGINE` warnings because the repository intentionally documents Node.js `>=22.12.0` / npm `>=10.0.0` while the recovery host has Node.js `v18.12.0` / npm `8.19.2`.
- `npm run verify:repo` — passed: repository bootstrap verification passed.
- `npm run lint` — passed TypeScript checks for `apps/api`, `apps/web`, `packages/shared`, and `packages/templates`.
- `npm run test` — passed all workspace tests:
  - `@resume-builder/api` — 6 Node test files passed.
  - `@resume-builder/web` — 1 Node test file passed.
  - `@resume-builder/shared` — 1 Node test file passed.
  - `@resume-builder/templates` — 1 Node test file passed, covering the 50-template catalogue and category distribution.
- `npm run build` — passed all workspace builds:
  - API TypeScript build passed.
  - Web TypeScript build passed into `dist/apps/web/browser`. The Angular CLI dev server remains available via `npm run dev:web` and requires the documented Node.js engine.
  - Shared package build passed.
  - Templates package build passed.
- `git diff --check` — passed with no whitespace errors.
- Basic secret grep — clean for live Stripe/Razorpay, AWS access key, private key, GitHub PAT, and Google API key patterns.
- `git status --short` — clean after the verification run.

Focused incremental checks run during recovery:

- `npm run test --workspace apps/api` — reproduced TypeScript failures before fixing missing user-aware resume service methods and JWT TTL typings; passed after fixes.
- `npm run build --workspace apps/api` — passed.
- `npm run test --workspace packages/shared` — reproduced shell-glob test failure, then passed after portable test script update.
- `npm run test --workspace packages/templates` — passed with new catalogue tests.
- `npm run build --workspace apps/web` — initially blocked by Angular CLI Node.js >=20.19/>=22.12 requirement; passed after using the TypeScript production artifact build path while preserving root engine requirements.
