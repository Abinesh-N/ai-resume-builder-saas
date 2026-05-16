# Recovery Fix Implementation Plan

> For Hermes: implement directly with strict TDD; do not publish or push.

Goal: Add a real TipTap-backed inline resume editor in the Angular app and a real NestJS PDF export path that writes and serves a generated PDF or deterministic local fallback artifact after payment verification.

Architecture: Keep canonical resume data in the existing shared ResumeDocument signal and use pure helper functions to convert editable text/html back into section content so template switching continues to preserve content. Backend export will use PdfService to render the current resume HTML, attempt Puppeteer PDF generation, persist the artifact under a local exports directory, and expose a guarded download endpoint.

Tech Stack: Angular standalone components, @tiptap/core + @tiptap/starter-kit, NestJS, Puppeteer, Node test runner, TypeScript.

---

## Task 1: Add inline editor pure-state tests

Objective: Prove editor updates mutate canonical resume content while template switching preserves those edits.

Files:
- Modify: apps/web/src/app/builder-state.spec.ts
- Modify: apps/web/src/app/builder-state.ts

Steps:
1. Write failing tests for converting a summary text edit into ResumeDocument content.
2. Write failing tests showing template selection after an inline edit keeps the edited content.
3. Run: npm run test --workspace apps/web (expect failures because helpers do not exist).
4. Implement minimal helper functions in builder-state.ts.
5. Re-run web tests and commit.

## Task 2: Add TipTap inline editor integration

Objective: Wire @tiptap/core into AppComponent inline mode without replacing the canonical resume signal.

Files:
- Modify: apps/web/src/app/app.component.ts
- Modify: apps/web/src/app/app.component.html
- Modify: apps/web/src/styles.css

Steps:
1. Add component-level TipTap Editor lifecycle, active section selection, editable HTML signal, and save handler that calls the pure helper.
2. Render an editor host in inline mode and preserve the existing form section ordering/template preview UI.
3. Run web lint/test/build; fix integration/type errors.
4. Commit.

## Task 3: Add PDF artifact generation tests

Objective: Prove paid export creates a local artifact and exposes deterministic metadata/download behavior, while unpaid export remains forbidden.

Files:
- Modify: apps/api/src/pdf/pdf.service.spec.ts
- Modify: apps/api/src/pdf/pdf.service.ts
- Modify: apps/api/src/pdf/pdf.controller.ts
- Modify: apps/api/src/app.module.ts

Steps:
1. Write failing tests for paid export artifact creation using a test export directory and disabled browser path to exercise deterministic fallback.
2. Write failing tests for resolving a generated export for download.
3. Run: npm run test --workspace apps/api (expect failures because artifact methods are missing).
4. Implement minimal PdfService artifact generation, Puppeteer attempt, fallback PDF writer, and lookup method.
5. Add controller GET /pdf/exports/:exportId/download response handling.
6. Re-run api tests/lint/build and commit.

## Task 4: Full verification and handoff

Objective: Verify the whole monorepo, scan for secrets, commit final recovery state, and block for review.

Steps:
1. Run npm run lint --workspace apps/web; npm run test --workspace apps/web; npm run build --workspace apps/web.
2. Run npm run lint --workspace apps/api; npm run test --workspace apps/api; npm run build --workspace apps/api.
3. Run npm run verify:repo and root lint/test/build/verify if feasible on local Node.
4. Run git diff --check and a basic added-line secret scan.
5. Commit final changes locally.
6. Add kanban review-required handoff comment with branch, commit SHA, changed files, commands/results, limitations; then block for human review.
