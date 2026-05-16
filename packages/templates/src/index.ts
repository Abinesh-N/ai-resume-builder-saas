export type ResumeTemplateCategory = 'ats-friendly' | 'modern' | 'creative' | 'minimal' | 'executive';
export type AtsLevel = 'high' | 'moderate' | 'creative';
export type TemplateLayoutType =
  | 'single-column'
  | 'single-column-with-aside'
  | 'single-column-editorial'
  | 'two-column-balanced'
  | 'two-column-visual';

export interface ResumeTemplateManifest {
  id: string;
  slug: string;
  name: string;
  category: ResumeTemplateCategory;
  professionTags: string[];
  atsLevel: AtsLevel;
  supportsDirectEditing: boolean;
  previewImage: string;
  sampleScreenshotTarget: string;
  page: {
    size: 'A4' | 'Letter';
    margins: { top: number; right: number; bottom: number; left: number };
  };
  layout: {
    type: TemplateLayoutType;
    sectionOrder: string[];
    slots: { header: string[]; main: string[]; side: string[] };
  };
  tokens: {
    fontFamily: string;
    fontSizePt: number;
    headingSizePt: number;
    lineHeight: number;
    accentColor: string;
    textColor: string;
    mutedColor: string;
    ruleColor: string;
  };
  visualCharacteristics: string;
  stylingApproach: string;
  constraints: {
    maxPagesRecommended: number;
    supportsPhoto: boolean;
    avoid: string[];
    printCssRequired: boolean;
  };
}

export const TEMPLATE_TARGET_COUNT = 50;

export const resumeTemplateCatalog: ResumeTemplateManifest[] = [
  {
    "id": "ats-core-classic",
    "slug": "ats-core-classic",
    "name": "ATS Core Classic",
    "category": "ats-friendly",
    "professionTags": [
      "operations",
      "administration",
      "general"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/ats-core-classic.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/ats-core-classic.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#1F2937",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "High-contrast serif nameplate, plain section rules, reverse-chronological rhythm.",
    "stylingApproach": "Georgia display with Arial body; 0.5pt gray dividers; no icons or columns.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "ats-clean-sans",
    "slug": "ats-clean-sans",
    "name": "ATS Clean Sans",
    "category": "ats-friendly",
    "professionTags": [
      "software",
      "product",
      "data"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/ats-clean-sans.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/ats-clean-sans.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#1F2937",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Modern sans-serif ATS baseline with compact skills bands.",
    "stylingApproach": "Inter/Arial stack; blue-black headings; simple comma-separated skills.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "ats-compact-impact",
    "slug": "ats-compact-impact",
    "name": "ATS Compact Impact",
    "category": "ats-friendly",
    "professionTags": [
      "sales",
      "marketing",
      "customer-success"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/ats-compact-impact.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/ats-compact-impact.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#1F2937",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Space-efficient layout for quantified achievements.",
    "stylingApproach": "Tight 10pt body; bold role/company line; impact metrics emphasized with tabular numerals.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "ats-public-sector",
    "slug": "ats-public-sector",
    "name": "ATS Public Sector",
    "category": "ats-friendly",
    "professionTags": [
      "government",
      "nonprofit",
      "education"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/ats-public-sector.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/ats-public-sector.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#1F2937",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Conservative public-sector document with clear eligibility sections.",
    "stylingApproach": "Times-like typography; expanded certifications/clearance slots; strict heading labels.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "ats-healthcare",
    "slug": "ats-healthcare",
    "name": "ATS Healthcare Standard",
    "category": "ats-friendly",
    "professionTags": [
      "healthcare",
      "nursing",
      "clinical"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/ats-healthcare.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/ats-healthcare.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#1F2937",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Credential-forward format with licenses and clinical rotations prioritized.",
    "stylingApproach": "License strip after header; simple bullets; no decorative color.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "ats-finance",
    "slug": "ats-finance",
    "name": "ATS Finance Ledger",
    "category": "ats-friendly",
    "professionTags": [
      "finance",
      "accounting",
      "banking"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/ats-finance.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/ats-finance.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#1F2937",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Financial resume with disciplined alignment and audit-friendly dates.",
    "stylingApproach": "Navy headings; right-aligned dates via flex only; tabular numbers.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "ats-engineering",
    "slug": "ats-engineering",
    "name": "ATS Engineering Spec",
    "category": "ats-friendly",
    "professionTags": [
      "engineering",
      "manufacturing",
      "qa"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/ats-engineering.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/ats-engineering.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#1F2937",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Technical certification and project-heavy ATS layout.",
    "stylingApproach": "Monospace micro labels for tools; ordered project bullets; strong section hierarchy.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "ats-legal",
    "slug": "ats-legal",
    "name": "ATS Legal Brief",
    "category": "ats-friendly",
    "professionTags": [
      "legal",
      "compliance",
      "policy"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/ats-legal.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/ats-legal.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#1F2937",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Formal legal document posture with admissions and matters.",
    "stylingApproach": "Serif headings; matter descriptions in concise bullets; jurisdiction/court slots.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "ats-educator",
    "slug": "ats-educator",
    "name": "ATS Educator",
    "category": "ats-friendly",
    "professionTags": [
      "teaching",
      "academic-support",
      "training"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/ats-educator.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/ats-educator.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#1F2937",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Education-first ATS resume for teaching and training roles.",
    "stylingApproach": "Credentials and classroom metrics before experience; clean lists.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "ats-fresher",
    "slug": "ats-fresher",
    "name": "ATS Fresher Starter",
    "category": "ats-friendly",
    "professionTags": [
      "student",
      "entry-level",
      "internship"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/ats-fresher.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/ats-fresher.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "education",
        "projects",
        "skills",
        "experience",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Arial, Helvetica, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#1F2937",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Entry-level structure emphasizing education, projects, internships.",
    "stylingApproach": "Education/project slots above experience; generous whitespace; simple typography.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "modern-product-grid",
    "slug": "modern-product-grid",
    "name": "Modern Product Grid",
    "category": "modern",
    "professionTags": [
      "product",
      "design",
      "strategy"
    ],
    "atsLevel": "moderate",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/modern-product-grid.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/modern-product-grid.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-balanced",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Inter, Arial, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#365DFF",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Editorial left rail for profile and skills with clean work timeline.",
    "stylingApproach": "Slate palette; Inter; subtle cards; DOM order stays summary/skills/experience.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "modern-developer-console",
    "slug": "modern-developer-console",
    "name": "Modern Developer Console",
    "category": "modern",
    "professionTags": [
      "software",
      "devops",
      "platform"
    ],
    "atsLevel": "moderate",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/modern-developer-console.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/modern-developer-console.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column-with-aside",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Inter, Arial, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#365DFF",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Developer-forward layout with code-like labels and projects module.",
    "stylingApproach": "Geist/monospace accents; black ink; restrained blue focus accents.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "modern-data-signal",
    "slug": "modern-data-signal",
    "name": "Modern Data Signal",
    "category": "modern",
    "professionTags": [
      "data",
      "analytics",
      "ml"
    ],
    "atsLevel": "moderate",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/modern-data-signal.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/modern-data-signal.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-balanced",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Inter, Arial, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#365DFF",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Data professional layout with metric chips and tool taxonomy.",
    "stylingApproach": "Soft cyan accent; tabular metric pills; charts are forbidden in PDF text layer.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "modern-growth-loop",
    "slug": "modern-growth-loop",
    "name": "Modern Growth Loop",
    "category": "modern",
    "professionTags": [
      "marketing",
      "growth",
      "sales"
    ],
    "atsLevel": "moderate",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/modern-growth-loop.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/modern-growth-loop.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Inter, Arial, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#365DFF",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Marketing resume focused on channels, experiments, and outcomes.",
    "stylingApproach": "Coral accent; compact campaign bullets; role KPIs highlighted as text.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "modern-operator",
    "slug": "modern-operator",
    "name": "Modern Operator",
    "category": "modern",
    "professionTags": [
      "operations",
      "supply-chain",
      "program"
    ],
    "atsLevel": "moderate",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/modern-operator.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/modern-operator.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-balanced",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Inter, Arial, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#365DFF",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Operations layout with process ownership and scale markers.",
    "stylingApproach": "Neutral green accent; section cards with light shaded headers.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "modern-consultant",
    "slug": "modern-consultant",
    "name": "Modern Consultant",
    "category": "modern",
    "professionTags": [
      "consulting",
      "strategy",
      "finance"
    ],
    "atsLevel": "moderate",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/modern-consultant.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/modern-consultant.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Inter, Arial, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#365DFF",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Consulting-friendly structure with crisp problem/action/result bullets.",
    "stylingApproach": "Navy accent; conservative rules; skill clusters below summary.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "modern-founder",
    "slug": "modern-founder",
    "name": "Modern Founder",
    "category": "modern",
    "professionTags": [
      "founder",
      "leadership",
      "startup"
    ],
    "atsLevel": "moderate",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/modern-founder.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/modern-founder.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-balanced",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Inter, Arial, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#365DFF",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Founder/operator profile with venture highlights and leadership scope.",
    "stylingApproach": "Dark header band; traction metrics as text chips; executive summary emphasis.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "modern-remote",
    "slug": "modern-remote",
    "name": "Modern Remote Ready",
    "category": "modern",
    "professionTags": [
      "remote",
      "support",
      "success"
    ],
    "atsLevel": "moderate",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/modern-remote.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/modern-remote.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column-with-aside",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Inter, Arial, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#365DFF",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Remote work layout surfacing tools, timezone, and async communication.",
    "stylingApproach": "Soft indigo accent; compact tool badges; availability slot optional.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "modern-ux-research",
    "slug": "modern-ux-research",
    "name": "Modern UX Research",
    "category": "modern",
    "professionTags": [
      "ux",
      "research",
      "design"
    ],
    "atsLevel": "moderate",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/modern-ux-research.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/modern-ux-research.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-balanced",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Inter, Arial, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#365DFF",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Research portfolio resume with methods, studies, and outcomes.",
    "stylingApproach": "Warm gray surfaces; study cards; publication/projects compatibility.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "modern-ai-practitioner",
    "slug": "modern-ai-practitioner",
    "name": "Modern AI Practitioner",
    "category": "modern",
    "professionTags": [
      "ai",
      "ml",
      "software"
    ],
    "atsLevel": "moderate",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/modern-ai-practitioner.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/modern-ai-practitioner.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Inter, Arial, sans-serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#365DFF",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "AI/ML resume emphasizing shipped systems, models, and evaluation.",
    "stylingApproach": "Monospace model/tool labels; violet accent; projects before education by default.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "creative-studio-card",
    "slug": "creative-studio-card",
    "name": "Creative Studio Card",
    "category": "creative",
    "professionTags": [
      "design",
      "brand",
      "content"
    ],
    "atsLevel": "creative",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/creative-studio-card.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/creative-studio-card.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-visual",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Source Sans 3, Georgia, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#B45309",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Portfolio-forward resume with expressive header and selected work cards.",
    "stylingApproach": "Large name typography; amber accent; moderate ATS due to visual two-column density.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": true,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "creative-editorial",
    "slug": "creative-editorial",
    "name": "Creative Editorial",
    "category": "creative",
    "professionTags": [
      "writing",
      "communications",
      "media"
    ],
    "atsLevel": "creative",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/creative-editorial.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/creative-editorial.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column-editorial",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Source Sans 3, Georgia, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#B45309",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Magazine-like editorial typography for writers and communicators.",
    "stylingApproach": "Serif display; generous leading; pull-quote summary rendered as text.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": true,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "creative-gallery",
    "slug": "creative-gallery",
    "name": "Creative Gallery",
    "category": "creative",
    "professionTags": [
      "visual-design",
      "art-direction",
      "photography"
    ],
    "atsLevel": "creative",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/creative-gallery.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/creative-gallery.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-visual",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Source Sans 3, Georgia, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#B45309",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Gallery-inspired layout for creative roles without image-dependent content.",
    "stylingApproach": "Portfolio links as text list; olive accent; no embedded thumbnails in core content.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": true,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "creative-motion",
    "slug": "creative-motion",
    "name": "Creative Motion",
    "category": "creative",
    "professionTags": [
      "motion",
      "video",
      "animation"
    ],
    "atsLevel": "creative",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/creative-motion.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/creative-motion.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-visual",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Source Sans 3, Georgia, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#B45309",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Kinetic-feeling typography with strong project sequencing.",
    "stylingApproach": "Condensed headings; timeline section; magenta accent used only for rules.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": true,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "creative-social",
    "slug": "creative-social",
    "name": "Creative Social Impact",
    "category": "creative",
    "professionTags": [
      "social-media",
      "creator",
      "community"
    ],
    "atsLevel": "creative",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/creative-social.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/creative-social.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column-with-aside",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Source Sans 3, Georgia, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#B45309",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Creator/community resume with platform metrics and campaigns.",
    "stylingApproach": "Rounded chips; teal accent; metrics remain plain selectable text.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": true,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "creative-event",
    "slug": "creative-event",
    "name": "Creative Event Producer",
    "category": "creative",
    "professionTags": [
      "events",
      "hospitality",
      "production"
    ],
    "atsLevel": "creative",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/creative-event.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/creative-event.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-balanced",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Source Sans 3, Georgia, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#B45309",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Event production layout emphasizing scale, vendors, and logistics.",
    "stylingApproach": "High-energy red accent; side facts column; experience remains primary DOM flow.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": true,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "creative-architect",
    "slug": "creative-architect",
    "name": "Creative Architect",
    "category": "creative",
    "professionTags": [
      "architecture",
      "interior",
      "urban-design"
    ],
    "atsLevel": "creative",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/creative-architect.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/creative-architect.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-visual",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Source Sans 3, Georgia, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#B45309",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Blueprint-inspired structure for architecture and spatial design.",
    "stylingApproach": "Fine blue rules; project/location metadata; no rasterized text.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": true,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "creative-culinary",
    "slug": "creative-culinary",
    "name": "Creative Culinary",
    "category": "creative",
    "professionTags": [
      "culinary",
      "hospitality",
      "food"
    ],
    "atsLevel": "creative",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/creative-culinary.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/creative-culinary.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column-editorial",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Source Sans 3, Georgia, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#B45309",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Hospitality resume with tasteful menu-like typography.",
    "stylingApproach": "Warm cream paper; dark brown text; certification/awards blocks.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": true,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "creative-fashion",
    "slug": "creative-fashion",
    "name": "Creative Fashion Minimal",
    "category": "creative",
    "professionTags": [
      "fashion",
      "retail",
      "styling"
    ],
    "atsLevel": "creative",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/creative-fashion.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/creative-fashion.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-visual",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Source Sans 3, Georgia, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#B45309",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "High-fashion editorial layout with strong whitespace.",
    "stylingApproach": "Tall typography; monochrome; optional accent line only.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": true,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "creative-narrative",
    "slug": "creative-narrative",
    "name": "Creative Narrative",
    "category": "creative",
    "professionTags": [
      "nonprofit",
      "arts",
      "education"
    ],
    "atsLevel": "creative",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/creative-narrative.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/creative-narrative.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column-editorial",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Source Sans 3, Georgia, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#B45309",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Story-driven resume for mission-led creative professionals.",
    "stylingApproach": "Warm serif summary; impact bullets; moderate ATS but text-safe.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": true,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "minimal-mono",
    "slug": "minimal-mono",
    "name": "Minimal Mono",
    "category": "minimal",
    "professionTags": [
      "software",
      "technical-writing",
      "data"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/minimal-mono.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/minimal-mono.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Geist, Arial, sans-serif",
      "fontSizePt": 10.25,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#111827",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Monochrome template with monospace metadata and quiet body rhythm.",
    "stylingApproach": "Geist Sans + mono labels; no color; shadow-free.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "minimal-air",
    "slug": "minimal-air",
    "name": "Minimal Air",
    "category": "minimal",
    "professionTags": [
      "design",
      "product",
      "consulting"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/minimal-air.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/minimal-air.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Geist, Arial, sans-serif",
      "fontSizePt": 10.25,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#111827",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Airy whitespace-first resume with few lines and strong hierarchy.",
    "stylingApproach": "11pt body; large margins; light gray dividers.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "minimal-compact",
    "slug": "minimal-compact",
    "name": "Minimal Compact",
    "category": "minimal",
    "professionTags": [
      "finance",
      "operations",
      "legal"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/minimal-compact.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/minimal-compact.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Geist, Arial, sans-serif",
      "fontSizePt": 10.25,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#111827",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "One-page-optimized compact system for experienced candidates.",
    "stylingApproach": "9.75pt body; tight bullets; maximum two accent weights.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "minimal-student",
    "slug": "minimal-student",
    "name": "Minimal Student",
    "category": "minimal",
    "professionTags": [
      "student",
      "internship",
      "research"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/minimal-student.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/minimal-student.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "education",
        "projects",
        "skills",
        "experience",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Geist, Arial, sans-serif",
      "fontSizePt": 10.25,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#111827",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Education and projects first with friendly blank-state tolerance.",
    "stylingApproach": "Simple sans; section order favors education/projects; no empty section artifacts.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "minimal-academic",
    "slug": "minimal-academic",
    "name": "Minimal Academic CV",
    "category": "minimal",
    "professionTags": [
      "academic",
      "research",
      "phd"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/minimal-academic.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/minimal-academic.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "education",
        "publications",
        "experience",
        "projects",
        "awards"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Geist, Arial, sans-serif",
      "fontSizePt": 10.25,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#111827",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "CV-ready minimal structure for publications and teaching.",
    "stylingApproach": "Serif headings; supports publications; page overflow optimized.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "minimal-service",
    "slug": "minimal-service",
    "name": "Minimal Service Professional",
    "category": "minimal",
    "professionTags": [
      "customer-support",
      "hospitality",
      "admin"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/minimal-service.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/minimal-service.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Geist, Arial, sans-serif",
      "fontSizePt": 10.25,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#111827",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Accessible straightforward resume for service and admin roles.",
    "stylingApproach": "Large readable 11pt type; plain language section headings.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "minimal-international",
    "slug": "minimal-international",
    "name": "Minimal International",
    "category": "minimal",
    "professionTags": [
      "global",
      "consulting",
      "ngo"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/minimal-international.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/minimal-international.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Geist, Arial, sans-serif",
      "fontSizePt": 10.25,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#111827",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Internationally neutral CV/resume that avoids region-specific flourishes.",
    "stylingApproach": "A4 defaults; optional languages/visa fields; conservative dates.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "minimal-grayline",
    "slug": "minimal-grayline",
    "name": "Minimal Grayline",
    "category": "minimal",
    "professionTags": [
      "general",
      "hr",
      "recruiting"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/minimal-grayline.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/minimal-grayline.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Geist, Arial, sans-serif",
      "fontSizePt": 10.25,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#111827",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Thin-line design with classic recruiter readability.",
    "stylingApproach": "Neutral gray rules; strong name; consistent spacing.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "minimal-skills-first",
    "slug": "minimal-skills-first",
    "name": "Minimal Skills First",
    "category": "minimal",
    "professionTags": [
      "it",
      "trades",
      "technical-support"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/minimal-skills-first.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/minimal-skills-first.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Geist, Arial, sans-serif",
      "fontSizePt": 10.25,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#111827",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Skills/certifications-first template for practical technical roles.",
    "stylingApproach": "Skill taxonomy before experience; certifications prominent.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "minimal-letterhead",
    "slug": "minimal-letterhead",
    "name": "Minimal Letterhead",
    "category": "minimal",
    "professionTags": [
      "executive-assistant",
      "admin",
      "office"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/minimal-letterhead.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/minimal-letterhead.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "skills",
        "experience",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Geist, Arial, sans-serif",
      "fontSizePt": 10.25,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#111827",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Professional letterhead-like top matter with simple sections.",
    "stylingApproach": "Contact row under name; elegant horizontal rule; no icons.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "executive-boardroom",
    "slug": "executive-boardroom",
    "name": "Executive Boardroom",
    "category": "executive",
    "professionTags": [
      "executive",
      "general-management",
      "strategy"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/executive-boardroom.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/executive-boardroom.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "experience",
        "skills",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Georgia, Times New Roman, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#0F2A44",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Board-ready leadership resume with powerful opening summary.",
    "stylingApproach": "Deep navy; serif display; executive highlights block.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "executive-cfo",
    "slug": "executive-cfo",
    "name": "Executive CFO",
    "category": "executive",
    "professionTags": [
      "finance",
      "cfo",
      "accounting"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/executive-cfo.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/executive-cfo.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "experience",
        "skills",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Georgia, Times New Roman, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#0F2A44",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Finance executive layout with governance, audit, and capital metrics.",
    "stylingApproach": "Navy/gold restrained accents; tabular financial figures.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "executive-cto",
    "slug": "executive-cto",
    "name": "Executive CTO",
    "category": "executive",
    "professionTags": [
      "technology-leadership",
      "cto",
      "engineering-management"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/executive-cto.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/executive-cto.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column-with-aside",
      "sectionOrder": [
        "summary",
        "experience",
        "skills",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Georgia, Times New Roman, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#0F2A44",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Technology leadership template balancing architecture and people impact.",
    "stylingApproach": "Charcoal/blue; tech stack side module; achievements remain main flow.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "executive-operations",
    "slug": "executive-operations",
    "name": "Executive Operations",
    "category": "executive",
    "professionTags": [
      "coo",
      "operations",
      "supply-chain"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/executive-operations.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/executive-operations.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-balanced",
      "sectionOrder": [
        "summary",
        "experience",
        "skills",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Georgia, Times New Roman, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#0F2A44",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Operational leadership resume with scale, process, and transformation themes.",
    "stylingApproach": "Strong summary rail; process metrics chips; high ATS moderate/high.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "executive-sales",
    "slug": "executive-sales",
    "name": "Executive Revenue",
    "category": "executive",
    "professionTags": [
      "sales-leadership",
      "revenue",
      "gtm"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/executive-sales.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/executive-sales.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "experience",
        "skills",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Georgia, Times New Roman, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#0F2A44",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Revenue leader layout with quota, ARR, and team-size emphasis.",
    "stylingApproach": "Emerald accent; quantified highlights; customers/markets section.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "executive-people",
    "slug": "executive-people",
    "name": "Executive People Leader",
    "category": "executive",
    "professionTags": [
      "hr",
      "people-ops",
      "talent"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/executive-people.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/executive-people.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "experience",
        "skills",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Georgia, Times New Roman, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#0F2A44",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "People leadership format for HR, culture, and talent transformation.",
    "stylingApproach": "Warm plum accent; leadership philosophy summary; programs section.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "executive-healthcare",
    "slug": "executive-healthcare",
    "name": "Executive Healthcare Leader",
    "category": "executive",
    "professionTags": [
      "healthcare-leadership",
      "clinical-admin"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/executive-healthcare.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/executive-healthcare.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "experience",
        "skills",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Georgia, Times New Roman, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#0F2A44",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Healthcare executive resume with compliance and care quality emphasis.",
    "stylingApproach": "Clinical blue; credentials strip; operations/quality outcomes.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "executive-nonprofit",
    "slug": "executive-nonprofit",
    "name": "Executive Nonprofit",
    "category": "executive",
    "professionTags": [
      "nonprofit",
      "fundraising",
      "programs"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/executive-nonprofit.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/executive-nonprofit.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "experience",
        "skills",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Georgia, Times New Roman, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#0F2A44",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Mission-driven executive format with fundraising and program outcomes.",
    "stylingApproach": "Deep green accent; impact summary; board/community sections.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "executive-legal",
    "slug": "executive-legal",
    "name": "Executive Legal Counsel",
    "category": "executive",
    "professionTags": [
      "legal-leadership",
      "compliance",
      "gc"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/executive-legal.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/executive-legal.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "single-column",
      "sectionOrder": [
        "summary",
        "experience",
        "skills",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Georgia, Times New Roman, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#0F2A44",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "General counsel and compliance executive layout.",
    "stylingApproach": "Formal serif; matters/risk/compliance achievements; admissions visible.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  },
  {
    "id": "executive-consulting-partner",
    "slug": "executive-consulting-partner",
    "name": "Executive Consulting Partner",
    "category": "executive",
    "professionTags": [
      "consulting",
      "partner",
      "advisory"
    ],
    "atsLevel": "high",
    "supportsDirectEditing": true,
    "previewImage": "/assets/templates/executive-consulting-partner.png",
    "sampleScreenshotTarget": "docs/screenshots/templates/executive-consulting-partner.png",
    "page": {
      "size": "A4",
      "margins": {
        "top": 32,
        "right": 32,
        "bottom": 34,
        "left": 32
      }
    },
    "layout": {
      "type": "two-column-balanced",
      "sectionOrder": [
        "summary",
        "experience",
        "skills",
        "projects",
        "education",
        "certifications"
      ],
      "slots": {
        "header": [
          "basics"
        ],
        "main": [
          "summary",
          "sections"
        ],
        "side": [
          "skills",
          "links",
          "certifications"
        ]
      }
    },
    "tokens": {
      "fontFamily": "Georgia, Times New Roman, serif",
      "fontSizePt": 10.5,
      "headingSizePt": 13,
      "lineHeight": 1.35,
      "accentColor": "#0F2A44",
      "textColor": "#111827",
      "mutedColor": "#4B5563",
      "ruleColor": "#D1D5DB"
    },
    "visualCharacteristics": "Partner-level advisory resume with industries, clients, and transformations.",
    "stylingApproach": "Sharp rules; industry expertise sidebar; case-like achievement bullets.",
    "constraints": {
      "maxPagesRecommended": 2,
      "supportsPhoto": false,
      "avoid": [
        "rasterized text",
        "content-only icons",
        "tables for core content"
      ],
      "printCssRequired": true
    }
  }
];

export const starterTemplates = resumeTemplateCatalog;

export function getTemplatesByCategory(category: ResumeTemplateCategory): ResumeTemplateManifest[] {
  return resumeTemplateCatalog.filter((template) => template.category === category);
}

export function getTemplateBySlug(slug: string): ResumeTemplateManifest | undefined {
  return resumeTemplateCatalog.find((template) => template.slug === slug);
}
