# UI/UX System — AI Resume Builder SaaS

This design direction is original, but borrows proven posture from Stripe, Vercel, and Linear: light, premium marketing surfaces; precise monochrome product chrome; and a dark focus mode for dense editing. The working product name used in design specs is "CareerOS" and can be replaced later.

## Product principles

1. Structured content first: every UI action edits canonical resume content, never template HTML. Template choice, theme, layout density, and page settings are presentation state only.
2. Preview trust: the live preview and Puppeteer PDF export must share the same renderer, manifest tokens, page margins, and print CSS contract.
3. Fast recruiter readability: default templates prioritize text extraction, predictable headings, and quantified bullets.
4. Guided power: beginners start in form mode; advanced users can edit bounded fields inline in the preview without escaping the schema.
5. Low-friction payment: export gating is clear and respectful; Razorpay charges ₹10/PDF only after a preview/export intent.

## Visual language

Brand posture: calm, credible, document-native, and technical enough for a production SaaS.

Recommended surface split:
- Landing: white canvas, deep navy text, violet CTA, blue-tinted premium shadows.
- Dashboard: light neutral productivity UI with crisp cards and strong empty states.
- Builder: split-pane workspace with optional dark chrome around the editor and a white paper preview.
- Template gallery: bright catalog grid with ATS safety metadata and category filters.

Reference synthesis:
- Stripe-inspired: light display typography, premium shadows, deep navy headings, violet CTA.
- Vercel-inspired: precise borders, Geist-like typography, minimal product cards, restrained motion.
- Linear-inspired: dark builder focus mode, soft translucent panels, command palette/search posture.

## Design tokens

### Core colors

| Token | Value | Role |
| --- | --- | --- |
| `--color-bg` | `#F7F8FB` | App background |
| `--color-surface` | `#FFFFFF` | Cards, panels, document canvas |
| `--color-ink` | `#08111F` | Primary text |
| `--color-muted` | `#64748B` | Secondary text |
| `--color-border` | `#E2E8F0` | Standard border/rule |
| `--color-primary` | `#4F46E5` | Primary action, active state |
| `--color-primary-hover` | `#4338CA` | Primary hover |
| `--color-accent` | `#0EA5E9` | Helpful product accent |
| `--color-success` | `#16A34A` | Paid/complete/ATS pass |
| `--color-warning` | `#F59E0B` | Template/page overflow warning |
| `--color-danger` | `#DC2626` | Destructive/error |
| `--color-builder-bg` | `#0B1020` | Builder focus chrome |
| `--color-builder-panel` | `#111827` | Dark panel surface |
| `--color-paper` | `#FFFFFF` | Resume page preview |

### Typography

- Product UI: Geist or Inter; fallback `system-ui, -apple-system, Segoe UI, sans-serif`.
- Resume templates: each manifest owns its font stack; prefer available/system fonts for stable PDF output.
- Monospace accents: Geist Mono / JetBrains Mono for template IDs, page size, command labels, and developer docs only.
- Landing display: 56/62 desktop, 42/48 tablet, 34/40 mobile; weight 600; letter spacing -0.04em.
- App h1: 28/36; h2: 22/30; body: 14/21; dense table/list: 13/18.
- Resume preview must display true print points from manifest tokens, not app typography tokens.

### Spacing, radii, and elevation

- Base spacing: 4px micro; 8px core rhythm; 12/16/24/32/48 section steps.
- App card radius: 14px. Inputs/buttons: 10px. Resume paper: 2px for print fidelity.
- Landing hero cards: Stripe-like shadow `0 24px 60px -28px rgba(50,50,93,.30), 0 14px 32px -18px rgba(15,23,42,.24)`.
- Product cards: Vercel-like ring shadow `0 0 0 1px rgba(15,23,42,.08), 0 8px 24px rgba(15,23,42,.06)`.
- Dark builder panels: `1px solid rgba(255,255,255,.08)`, no heavy shadows.

### Interaction states

- Focus ring: `0 0 0 3px rgba(79,70,229,.22)` plus 1px primary border.
- Hover: lift product cards by 1–2px only; do not animate resume paper position during editing.
- Disabled: opacity alone is insufficient; use muted text, clear disabled cursor, and explanatory tooltip for paid/export gates.
- Autosave: show subtle "Saved 12s ago" and command history state; avoid modal interruptions.

## Component system

### Marketing/landing components

1. Sticky top nav: left logo, center links, right Sign in + Start free. Collapse to hamburger below 768px.
2. Hero: headline, subcopy, primary CTA "Build my resume", secondary "Browse templates", and a product preview showing form, AI suggestions, and resume page.
3. Trust strip: not fake logos; use capability badges instead until real customers exist.
4. Feature narrative: Preserve content, edit directly, switch templates, pay ₹10/export, exact PDFs.
5. Template preview carousel: 5 category cards, each with ATS score label and sample thumbnail placeholder.
6. Pricing/export block: free editing, ₹10 per verified PDF export, Razorpay-secured.
7. FAQ/security block: no production secrets, payment verification server-side, AI stub/no-key mode.

### Dashboard components

- Resume list cards: title, template, updated time, ATS status, last export status, actions.
- Empty state: "Create your first resume" with import/sample option.
- Template gallery entry point: filter chips by category and profession.
- Payment/export history: paid exports are ledger records, never just UI state.
- Account/profile: name, email, default target role, AI/provider status if applicable.

### Builder shell

Desktop layout:
- Left rail: resume switcher, dashboard, templates, export history, account.
- Editor panel: form builder or inline properties depending on selected mode.
- Center/right preview: white A4 page canvas with zoom controls, page overflow indicators, and field selection overlays.
- Right inspector (optional >=1280px): AI assistant, ATS checks, template settings.

Tablet layout:
- Top segmented control switches Edit / Preview / AI.
- Preview occupies full width when active; editor becomes stacked accordions.

Mobile layout:
- Guided form mode first. Inline preview editing is view/select-only; rich text fields open in full-screen sheet.
- Export CTA remains sticky at bottom only after preview is generated.

## Builder modes

### Form mode

Best for new users and safe canonical editing.

Flow:
1. Basics step: name, headline, contact, links.
2. Section accordions: summary, skills, experience, projects, education, certifications, custom.
3. Repeatable item cards with drag handles and collapse states.
4. TipTap field editors only for summary, descriptions, and bullets.
5. AI assist buttons at field level: Rewrite, Quantify, Shorten, Match job description.
6. Live preview updates with autosave debounce.

Important states:
- Missing optional field: template hides empty slot without leaving visual gaps.
- Long bullet overflow: preview highlights affected bullet and suggests shorten/split.
- Reorder: Angular CDK drag/drop updates stable `order`, not array identity alone.
- Undo/redo: command bar shows content commands and text-field commands separately.

### Advanced inline editor mode

Best for polishing layout while preserving data.

Rules:
- Clicking rendered text selects a bounded field and opens a TipTap inline editor for that field only.
- Section headers, item blocks, and skills chips can be selected, reordered, hidden, or renamed through structured controls.
- Generated template HTML is never directly editable.
- Direct template editing writes back to canonical `content.sections[].items[].bullets[]`, `summary`, or `basics` fields.
- Template switcher must show "Content will be preserved; only layout changes" and run content invariant tests in code.

Inline controls:
- Field bubble menu: Bold, italic, link, improve with AI, accept/revert suggestion.
- Section toolbar: move up/down, hide/show, rename, add item.
- Page toolbar: zoom, fit width, show page breaks, switch A4/Letter if supported.
- Command palette: Add section, Switch template, Check ATS, Export PDF, Undo, Redo.

## AI assistance UX

- AI panel has deterministic fallback copy when no API key exists: show "Mock AI suggestions" badge.
- Suggestions are never auto-applied. User must Accept, Insert as new bullet, or Dismiss.
- Prompt contexts should use plain text mirrors and target role; avoid logging raw resume content.
- Provide before/after diff for rewritten bullets.
- Include safe empty/error states: provider unavailable, no target role, too little content.

## Payment and export UX

1. User clicks Export PDF.
2. App runs preflight: content saved, template render ok, page overflow check, selected paid/free state.
3. If unpaid, show ₹10 PDF export sheet with Razorpay details and backend verification note.
4. Backend creates order; frontend opens Razorpay Checkout.
5. After checkout, UI shows verifying state while backend verifies signature.
6. Only after verified payment does export job start.
7. Export status: queued, rendering, ready, failed. Failed paid exports should show retry/support path.

Do not show "Payment successful" based only on Razorpay frontend callback; label it "Payment received, verifying" until backend returns verified.

## Accessibility and responsive requirements

- All controls need visible focus states and keyboard access.
- Drag/drop must have move up/down alternatives.
- Template color contrast minimum: 4.5:1 for body text, 3:1 for large headings/rules where meaningful.
- Builder split panes need labelled resize controls or fixed responsive breakpoints.
- Resume preview selection overlays cannot obscure text in exported PDF; overlays are app-only.
- Mobile hit targets: 44px minimum.
