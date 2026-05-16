# Resume Builder UX Flows and Screen Specs

## Route map

| Route | Purpose | Primary action |
| --- | --- | --- |
| `/` | SaaS landing page | Start building |
| `/auth/login`, `/auth/register` | Account access | Continue to dashboard |
| `/dashboard` | Resume library and export history | Create resume |
| `/templates` | Template catalogue | Use template |
| `/resumes/:id/builder` | Main form + preview builder | Improve/export resume |
| `/resumes/:id/preview` | Full-page preview and PDF preflight | Export PDF |
| `/account` | User preferences | Update profile |

## Landing page direction

Hero message: "Build a resume that survives template switching." This differentiates the product from visual-only resume builders.

Section order:
1. Navigation with Start free and Sign in.
2. Hero with product composite: left form panel, middle AI suggestion card, right A4 resume preview.
3. "Why structured resumes win" explaining content preservation, ATS-safe templates, exact PDFs.
4. Template categories: ATS-friendly, Modern, Creative, Minimal, Executive.
5. Builder workflow: Write → Improve with AI → Switch template → Verify → Export.
6. Payment trust: Free to build, ₹10 per PDF, Razorpay signature verification on backend.
7. Developer/production trust: Angular + NestJS + PostgreSQL, Puppeteer render, safe AI stub.
8. CTA footer.

Copy tone: direct, technical enough to build trust, no fake user counts or invented customer logos.

## Dashboard screen

### Layout

- Header: workspace title, create resume button, profile menu.
- Search/filter row: search title/role, category filter, sort by updated/exported.
- Resume cards grid on desktop, list on mobile.
- Right rail on desktop: export ledger summary, onboarding checklist, AI provider status.

### Resume card fields

- Resume title and target role.
- Current template name/category.
- Updated timestamp.
- ATS readiness badge: Draft, Needs work, Strong, Exported.
- Last paid export status if any.
- Actions: Continue editing, Duplicate, Export, Delete.

### Empty states

- No resumes: show sample resume import and blank resume start.
- No exports: explain ₹10/PDF and backend verification.
- AI unavailable: show mock suggestions are active, not an error.

## Template catalogue screen

Filters:
- Category: ATS-friendly, Modern, Creative, Minimal, Executive.
- ATS level: high, moderate, creative.
- Profession tags: software, finance, healthcare, education, design, operations, sales, legal, academic, student.
- Layout: single-column, two-column, with-aside, editorial.

Card anatomy:
- Thumbnail placeholder generated from template tokens.
- Template name and category.
- ATS safety badge.
- Best-for profession tags.
- Constraints: photo support, max pages recommended, long-content behavior.
- Actions: Preview with sample, Use template, Compare.

Switching template microcopy:
"Your content stays unchanged. We only update templateId, theme, and layout settings."

## Builder form mode screen

### Primary layout

Left/editor panel:
- Mode switch: Form / Inline.
- Section accordion list with add/reorder controls.
- Rich text TipTap fields for summary, descriptions, bullets.
- AI quick action beside editable text fields.

Preview panel:
- Template paper with page break guides.
- Zoom: 75, 100, Fit width.
- Overflow markers linked back to source fields.
- Selection overlay only in app, never in print CSS.

Inspector/AI panel:
- ATS checklist.
- AI suggestions queue.
- Template settings: density, accent color when allowed, page size.

### Required interactions

- Add/remove/reorder sections with keyboard accessible fallback.
- Add item in section, duplicate item, collapse item.
- Drag/drop sections and items via Angular CDK.
- Undo/redo for structural changes; TipTap history for active text field.
- Autosave with conflict/version handling.
- Preserve content when switching templates.

## Advanced inline editor screen

### Selection model

- Click text field: opens inline TipTap field editor.
- Click section area: opens section toolbar.
- Click empty section slot: prompts add content or hide section.
- Click page background: deselects and shows page/template settings.

### Inline toolbar

- Text marks: bold, italic, link, clear formatting.
- AI actions: improve, quantify, shorten, tailor to role.
- Field actions: revert field, copy plain text.

### Safety boundaries

- No freeform HTML editing.
- No drag inside arbitrary rendered HTML; structural reordering uses section/item handles.
- Template-specific visual settings cannot mutate canonical content.

## PDF export flow

Preflight checklist shown before payment:
- Saved resume version.
- Template manifest loaded.
- Page overflow status.
- Text extraction ready (implementation gate for QA).
- Payment amount ₹10 shown as 1000 paise in backend.

Payment states:
- Creating Razorpay order.
- Waiting for checkout.
- Payment received, verifying signature.
- Verified; rendering PDF.
- Ready to download.
- Failed with retry.

## Implementation notes for Angular/NestJS coder-worker

- Keep route-level layout components separate from resume renderer components.
- Resume renderer should accept `{ content, templateManifest, theme, mode }` where mode is `preview | print | thumbnail`.
- Print mode must hide app overlays, resize handles, selection outlines, and non-print controls.
- `switch-template` endpoint changes template ID/theme only and should be covered by deep equality test on `content`.
- Rich editor emits structured TipTap JSON plus plainText mirror to shared schema.
- Template gallery should consume `resumeTemplateCatalog` from `packages/templates`.
