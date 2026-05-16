# 50 Professional Resume Template Catalogue

All templates render from the canonical resume schema. Switching templates must not mutate `content`; it changes only `templateId`, optional `theme`, and renderer/layout settings.

Machine-readable source: `packages/templates/src/index.ts`.

## Ats-Friendly (10)

| Slug | Name | ATS | Layout | Best for | Visual characteristics | Styling approach |
| --- | --- | --- | --- | --- | --- | --- |
| `ats-core-classic` | ATS Core Classic | high | single-column | operations, administration, general | High-contrast serif nameplate, plain section rules, reverse-chronological rhythm. | Georgia display with Arial body; 0.5pt gray dividers; no icons or columns. |
| `ats-clean-sans` | ATS Clean Sans | high | single-column | software, product, data | Modern sans-serif ATS baseline with compact skills bands. | Inter/Arial stack; blue-black headings; simple comma-separated skills. |
| `ats-compact-impact` | ATS Compact Impact | high | single-column | sales, marketing, customer-success | Space-efficient layout for quantified achievements. | Tight 10pt body; bold role/company line; impact metrics emphasized with tabular numerals. |
| `ats-public-sector` | ATS Public Sector | high | single-column | government, nonprofit, education | Conservative public-sector document with clear eligibility sections. | Times-like typography; expanded certifications/clearance slots; strict heading labels. |
| `ats-healthcare` | ATS Healthcare Standard | high | single-column | healthcare, nursing, clinical | Credential-forward format with licenses and clinical rotations prioritized. | License strip after header; simple bullets; no decorative color. |
| `ats-finance` | ATS Finance Ledger | high | single-column | finance, accounting, banking | Financial resume with disciplined alignment and audit-friendly dates. | Navy headings; right-aligned dates via flex only; tabular numbers. |
| `ats-engineering` | ATS Engineering Spec | high | single-column | engineering, manufacturing, qa | Technical certification and project-heavy ATS layout. | Monospace micro labels for tools; ordered project bullets; strong section hierarchy. |
| `ats-legal` | ATS Legal Brief | high | single-column | legal, compliance, policy | Formal legal document posture with admissions and matters. | Serif headings; matter descriptions in concise bullets; jurisdiction/court slots. |
| `ats-educator` | ATS Educator | high | single-column | teaching, academic-support, training | Education-first ATS resume for teaching and training roles. | Credentials and classroom metrics before experience; clean lists. |
| `ats-fresher` | ATS Fresher Starter | high | single-column | student, entry-level, internship | Entry-level structure emphasizing education, projects, internships. | Education/project slots above experience; generous whitespace; simple typography. |

## Modern (10)

| Slug | Name | ATS | Layout | Best for | Visual characteristics | Styling approach |
| --- | --- | --- | --- | --- | --- | --- |
| `modern-product-grid` | Modern Product Grid | moderate | two-column-balanced | product, design, strategy | Editorial left rail for profile and skills with clean work timeline. | Slate palette; Inter; subtle cards; DOM order stays summary/skills/experience. |
| `modern-developer-console` | Modern Developer Console | moderate | single-column-with-aside | software, devops, platform | Developer-forward layout with code-like labels and projects module. | Geist/monospace accents; black ink; restrained blue focus accents. |
| `modern-data-signal` | Modern Data Signal | moderate | two-column-balanced | data, analytics, ml | Data professional layout with metric chips and tool taxonomy. | Soft cyan accent; tabular metric pills; charts are forbidden in PDF text layer. |
| `modern-growth-loop` | Modern Growth Loop | moderate | single-column | marketing, growth, sales | Marketing resume focused on channels, experiments, and outcomes. | Coral accent; compact campaign bullets; role KPIs highlighted as text. |
| `modern-operator` | Modern Operator | moderate | two-column-balanced | operations, supply-chain, program | Operations layout with process ownership and scale markers. | Neutral green accent; section cards with light shaded headers. |
| `modern-consultant` | Modern Consultant | moderate | single-column | consulting, strategy, finance | Consulting-friendly structure with crisp problem/action/result bullets. | Navy accent; conservative rules; skill clusters below summary. |
| `modern-founder` | Modern Founder | moderate | two-column-balanced | founder, leadership, startup | Founder/operator profile with venture highlights and leadership scope. | Dark header band; traction metrics as text chips; executive summary emphasis. |
| `modern-remote` | Modern Remote Ready | moderate | single-column-with-aside | remote, support, success | Remote work layout surfacing tools, timezone, and async communication. | Soft indigo accent; compact tool badges; availability slot optional. |
| `modern-ux-research` | Modern UX Research | moderate | two-column-balanced | ux, research, design | Research portfolio resume with methods, studies, and outcomes. | Warm gray surfaces; study cards; publication/projects compatibility. |
| `modern-ai-practitioner` | Modern AI Practitioner | moderate | single-column | ai, ml, software | AI/ML resume emphasizing shipped systems, models, and evaluation. | Monospace model/tool labels; violet accent; projects before education by default. |

## Creative (10)

| Slug | Name | ATS | Layout | Best for | Visual characteristics | Styling approach |
| --- | --- | --- | --- | --- | --- | --- |
| `creative-studio-card` | Creative Studio Card | creative | two-column-visual | design, brand, content | Portfolio-forward resume with expressive header and selected work cards. | Large name typography; amber accent; moderate ATS due to visual two-column density. |
| `creative-editorial` | Creative Editorial | creative | single-column-editorial | writing, communications, media | Magazine-like editorial typography for writers and communicators. | Serif display; generous leading; pull-quote summary rendered as text. |
| `creative-gallery` | Creative Gallery | creative | two-column-visual | visual-design, art-direction, photography | Gallery-inspired layout for creative roles without image-dependent content. | Portfolio links as text list; olive accent; no embedded thumbnails in core content. |
| `creative-motion` | Creative Motion | creative | two-column-visual | motion, video, animation | Kinetic-feeling typography with strong project sequencing. | Condensed headings; timeline section; magenta accent used only for rules. |
| `creative-social` | Creative Social Impact | creative | single-column-with-aside | social-media, creator, community | Creator/community resume with platform metrics and campaigns. | Rounded chips; teal accent; metrics remain plain selectable text. |
| `creative-event` | Creative Event Producer | creative | two-column-balanced | events, hospitality, production | Event production layout emphasizing scale, vendors, and logistics. | High-energy red accent; side facts column; experience remains primary DOM flow. |
| `creative-architect` | Creative Architect | creative | two-column-visual | architecture, interior, urban-design | Blueprint-inspired structure for architecture and spatial design. | Fine blue rules; project/location metadata; no rasterized text. |
| `creative-culinary` | Creative Culinary | creative | single-column-editorial | culinary, hospitality, food | Hospitality resume with tasteful menu-like typography. | Warm cream paper; dark brown text; certification/awards blocks. |
| `creative-fashion` | Creative Fashion Minimal | creative | two-column-visual | fashion, retail, styling | High-fashion editorial layout with strong whitespace. | Tall typography; monochrome; optional accent line only. |
| `creative-narrative` | Creative Narrative | creative | single-column-editorial | nonprofit, arts, education | Story-driven resume for mission-led creative professionals. | Warm serif summary; impact bullets; moderate ATS but text-safe. |

## Minimal (10)

| Slug | Name | ATS | Layout | Best for | Visual characteristics | Styling approach |
| --- | --- | --- | --- | --- | --- | --- |
| `minimal-mono` | Minimal Mono | high | single-column | software, technical-writing, data | Monochrome template with monospace metadata and quiet body rhythm. | Geist Sans + mono labels; no color; shadow-free. |
| `minimal-air` | Minimal Air | high | single-column | design, product, consulting | Airy whitespace-first resume with few lines and strong hierarchy. | 11pt body; large margins; light gray dividers. |
| `minimal-compact` | Minimal Compact | high | single-column | finance, operations, legal | One-page-optimized compact system for experienced candidates. | 9.75pt body; tight bullets; maximum two accent weights. |
| `minimal-student` | Minimal Student | high | single-column | student, internship, research | Education and projects first with friendly blank-state tolerance. | Simple sans; section order favors education/projects; no empty section artifacts. |
| `minimal-academic` | Minimal Academic CV | high | single-column | academic, research, phd | CV-ready minimal structure for publications and teaching. | Serif headings; supports publications; page overflow optimized. |
| `minimal-service` | Minimal Service Professional | high | single-column | customer-support, hospitality, admin | Accessible straightforward resume for service and admin roles. | Large readable 11pt type; plain language section headings. |
| `minimal-international` | Minimal International | high | single-column | global, consulting, ngo | Internationally neutral CV/resume that avoids region-specific flourishes. | A4 defaults; optional languages/visa fields; conservative dates. |
| `minimal-grayline` | Minimal Grayline | high | single-column | general, hr, recruiting | Thin-line design with classic recruiter readability. | Neutral gray rules; strong name; consistent spacing. |
| `minimal-skills-first` | Minimal Skills First | high | single-column | it, trades, technical-support | Skills/certifications-first template for practical technical roles. | Skill taxonomy before experience; certifications prominent. |
| `minimal-letterhead` | Minimal Letterhead | high | single-column | executive-assistant, admin, office | Professional letterhead-like top matter with simple sections. | Contact row under name; elegant horizontal rule; no icons. |

## Executive (10)

| Slug | Name | ATS | Layout | Best for | Visual characteristics | Styling approach |
| --- | --- | --- | --- | --- | --- | --- |
| `executive-boardroom` | Executive Boardroom | high | single-column | executive, general-management, strategy | Board-ready leadership resume with powerful opening summary. | Deep navy; serif display; executive highlights block. |
| `executive-cfo` | Executive CFO | high | single-column | finance, cfo, accounting | Finance executive layout with governance, audit, and capital metrics. | Navy/gold restrained accents; tabular financial figures. |
| `executive-cto` | Executive CTO | high | single-column-with-aside | technology-leadership, cto, engineering-management | Technology leadership template balancing architecture and people impact. | Charcoal/blue; tech stack side module; achievements remain main flow. |
| `executive-operations` | Executive Operations | high | two-column-balanced | coo, operations, supply-chain | Operational leadership resume with scale, process, and transformation themes. | Strong summary rail; process metrics chips; high ATS moderate/high. |
| `executive-sales` | Executive Revenue | high | single-column | sales-leadership, revenue, gtm | Revenue leader layout with quota, ARR, and team-size emphasis. | Emerald accent; quantified highlights; customers/markets section. |
| `executive-people` | Executive People Leader | high | single-column | hr, people-ops, talent | People leadership format for HR, culture, and talent transformation. | Warm plum accent; leadership philosophy summary; programs section. |
| `executive-healthcare` | Executive Healthcare Leader | high | single-column | healthcare-leadership, clinical-admin | Healthcare executive resume with compliance and care quality emphasis. | Clinical blue; credentials strip; operations/quality outcomes. |
| `executive-nonprofit` | Executive Nonprofit | high | single-column | nonprofit, fundraising, programs | Mission-driven executive format with fundraising and program outcomes. | Deep green accent; impact summary; board/community sections. |
| `executive-legal` | Executive Legal Counsel | high | single-column | legal-leadership, compliance, gc | General counsel and compliance executive layout. | Formal serif; matters/risk/compliance achievements; admissions visible. |
| `executive-consulting-partner` | Executive Consulting Partner | high | two-column-balanced | consulting, partner, advisory | Partner-level advisory resume with industries, clients, and transformations. | Sharp rules; industry expertise sidebar; case-like achievement bullets. |

## Renderer requirements

- DOM order must follow canonical section order even when CSS creates visual columns.
- All name, contact, headings, roles, dates, organizations, bullets, skills, and links must be selectable text.
- No essential content in icons, canvas, background images, SVG-only text, or absolute-positioned text boxes.
- Print CSS must define A4/Letter size, margins from manifest, page-break behavior, and hide app-only overlays.
- Thumbnail mode can simplify content but must use the same design tokens as preview/print mode.
- Every template should be tested with complete sample data, missing optional fields, long bullets, and two-page overflow.
