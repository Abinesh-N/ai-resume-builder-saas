# Screenshot and GitHub Asset Plan

## Asset directories

Create these paths as the UI becomes real:

```text
assets/
  brand/
    logo.svg
    wordmark.svg
  templates/
    ats-core-classic.png
    ... one thumbnail per template slug
screenshots/
  landing-desktop.png
  landing-mobile.png
  dashboard-empty.png
  dashboard-with-resumes.png
  builder-form-mode.png
  builder-inline-mode.png
  builder-mobile-preview.png
  template-gallery.png
  payment-export-flow.png
  pdf-output-sample.png
  ai-mock-suggestions.png
  ats-preflight.png
docs/screenshots/templates/
  ... exact template preview captures named by slug
```

README currently says screenshots are pending. Once UI implementation exists, update README with a screenshot table and short captions.

## Required screenshots for QA/public GitHub

1. Landing desktop 1440px wide.
2. Landing mobile 390px wide.
3. Dashboard empty state.
4. Dashboard with 3 sample resumes.
5. Template catalogue filtered to each category.
6. Builder form mode with live preview.
7. Builder advanced inline editor mode with selected bullet field.
8. AI mock suggestions panel when no API key is present.
9. Template switch confirmation showing content preservation copy.
10. Razorpay export sheet and backend verification pending state.
11. Successful PDF ready state.
12. Sample exported PDF preview from Puppeteer.

## Capture guidance

- Use deterministic seed sample data; do not capture real user PII.
- Use test-mode/mock payment labels only.
- Show AI provider status as mock/stub unless a test key is intentionally configured.
- Capture both light dashboard and dark builder chrome if implemented.
- Keep thumbnails under 500KB where possible for GitHub readability.
- Prefer PNG for UI screenshots; SVG for logos/diagrams; avoid committing generated PDFs unless needed for QA.

## README/GitHub presentation order

1. Hero screenshot: builder split view.
2. 3-bullet value prop: content preservation, 50 templates, ₹10 verified PDF export.
3. Stack badges: Angular, NestJS, PostgreSQL, Razorpay, Puppeteer, TipTap.
4. Setup section with `.env.example` and mock AI/payment defaults.
5. Screenshots grid.
6. Architecture and security notes.
7. Verification commands.
8. Deployment docs link.

## Coder-worker implementation notes

- Add a sample-data seed used by screenshots and tests.
- Add a thumbnail generation script after renderer exists: render each manifest in thumbnail mode and write to `assets/templates/{slug}.png`.
- Add a screenshot script later with Playwright or Puppeteer for fixed viewport captures.
- Screenshot tests should not depend on production secrets or real Razorpay checkout.
