export type ResumeSectionType =
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'custom';

export interface ResumeSection {
  id: string;
  type: ResumeSectionType;
  title: string;
  content: unknown;
  order: number;
}

export interface ResumeDocument {
  id: string;
  userId: string;
  title: string;
  templateId: string;
  content: {
    sections: ResumeSection[];
  };
  templateConfig: Record<string, unknown>;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  resumeId: string;
  amountInr: 10;
  provider: 'razorpay';
  status: 'created' | 'paid' | 'failed' | 'refunded';
}
