export type ResumeSectionType =
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'awards'
  | 'languages'
  | 'links'
  | 'custom';

export type PaymentStatus = 'created' | 'paid' | 'failed' | 'refunded';
export type PaymentProvider = 'razorpay';
export type AiProvider = 'mock' | 'openai-compatible';
export type ExportFormat = 'pdf';

export const PDF_PRICE_INR = 10 as const;
export const DEFAULT_TEMPLATE_ID = 'ats-core-classic';

export interface UserDto {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface ResumeBasics {
  fullName: string;
  headline: string;
  email: string;
  phone?: string;
  location?: string;
  website?: string;
  links: Array<{ label: string; url: string }>;
}

export interface ResumeSection {
  id: string;
  type: ResumeSectionType;
  title: string;
  content: unknown;
  order: number;
  locked?: boolean;
}

export interface ResumeDocument {
  id: string;
  userId: string;
  title: string;
  templateId: string;
  basics: ResumeBasics;
  content: {
    sections: ResumeSection[];
  };
  templateConfig: Record<string, unknown>;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface ResumeListItem {
  id: string;
  title: string;
  templateId: string;
  updatedAt: string;
}

export interface TemplateSummary {
  id: string;
  slug: string;
  name: string;
  category: 'ats-friendly' | 'modern' | 'creative' | 'minimal' | 'executive';
  previewImage: string;
  supportsDirectEditing: boolean;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  resumeId: string;
  amountInr: typeof PDF_PRICE_INR;
  currency: 'INR';
  provider: PaymentProvider;
  providerOrderId: string;
  providerPaymentId?: string;
  status: PaymentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePaymentOrderRequest {
  resumeId: string;
  amountInr: typeof PDF_PRICE_INR;
}

export interface CreatePaymentOrderResponse {
  orderId: string;
  amountInr: typeof PDF_PRICE_INR;
  currency: 'INR';
  razorpayKeyId: string;
}

export interface VerifyPaymentRequest {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  resumeId: string;
}

export interface AiAssistRequest {
  resumeId: string;
  sectionId?: string;
  instruction: 'improve-summary' | 'rewrite-bullets' | 'keyword-targeting' | 'tone-adjust';
  targetRole?: string;
  text: string;
}

export interface AiAssistResponse {
  provider: AiProvider;
  suggestions: string[];
  safeMock: boolean;
}

export interface PdfExportRequest {
  resumeId: string;
  templateId: string;
  paymentId: string;
  format: ExportFormat;
}

export interface PdfExportResponse {
  exportId: string;
  resumeId: string;
  downloadUrl: string;
  expiresAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  user: UserDto;
}

export const API_ENDPOINTS = {
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    refresh: '/auth/refresh',
    me: '/auth/me',
  },
  users: {
    me: '/users/me',
  },
  resumes: {
    list: '/resumes',
    create: '/resumes',
    byId: (resumeId: string) => `/resumes/${encodeURIComponent(resumeId)}`,
    duplicate: (resumeId: string) => `/resumes/${encodeURIComponent(resumeId)}/duplicate`,
    switchTemplate: (resumeId: string) => `/resumes/${encodeURIComponent(resumeId)}/template`,
    reorderSections: (resumeId: string) => `/resumes/${encodeURIComponent(resumeId)}/sections/reorder`,
  },
  templates: {
    list: '/templates',
    byId: (templateId: string) => `/templates/${encodeURIComponent(templateId)}`,
  },
  payments: {
    createOrder: '/payments/orders',
    verify: '/payments/verify',
  },
  pdf: {
    export: (resumeId: string) => `/pdf/${encodeURIComponent(resumeId)}/export`,
  },
  ai: {
    assist: '/ai/assist',
  },
} as const;

export function getBuilderRouteForResume(resumeId: string): string {
  return `/builder/${encodeURIComponent(resumeId)}`;
}

export function normalizeResumeSectionOrder(resume: ResumeDocument): ResumeSection[] {
  return [...resume.content.sections].sort((left, right) => {
    if (left.order === right.order) {
      return left.id.localeCompare(right.id);
    }
    return left.order - right.order;
  });
}

export function applyTemplateSelection(resume: ResumeDocument, templateId: string): ResumeDocument {
  const now = new Date().toISOString();
  return {
    ...resume,
    templateId,
    content: {
      sections: resume.content.sections.map((section) => ({
        ...section,
        content: cloneJson(section.content),
      })),
    },
    basics: cloneJson(resume.basics),
    templateConfig: {
      ...resume.templateConfig,
      lastTemplateId: resume.templateId,
    },
    version: resume.version + 1,
    updatedAt: now,
  };
}

export function createSampleResumeDocument(overrides: Partial<ResumeDocument> & { sections?: ResumeSection[] } = {}): ResumeDocument {
  const now = new Date().toISOString();
  const { sections, ...resumeOverrides } = overrides;
  return {
    id: 'resume_sample',
    userId: 'user_sample',
    title: 'Product Manager Resume',
    templateId: DEFAULT_TEMPLATE_ID,
    basics: {
      fullName: 'Aarav Sharma',
      headline: 'Senior Product Manager',
      email: 'aarav@example.com',
      phone: '+91 90000 00000',
      location: 'Bengaluru, India',
      website: 'https://example.com',
      links: [{ label: 'LinkedIn', url: 'https://linkedin.com/in/example' }],
    },
    content: {
      sections: sections ?? [
        {
          id: 'summary',
          type: 'summary',
          title: 'Summary',
          content: { text: 'Outcome-focused resume builder sample profile.' },
          order: 1,
        },
        {
          id: 'experience',
          type: 'experience',
          title: 'Experience',
          content: {
            roles: [
              {
                company: 'Northstar Labs',
                title: 'Senior Product Manager',
                start: '2021',
                end: 'Present',
                bullets: ['Launched AI-assisted resume workflows for 40k users.'],
              },
            ],
          },
          order: 2,
        },
      ],
    },
    templateConfig: {},
    version: 1,
    createdAt: now,
    updatedAt: now,
    ...resumeOverrides,
  };
}

function cloneJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
