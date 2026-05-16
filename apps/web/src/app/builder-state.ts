import { applyTemplateSelection, type ResumeDocument, type ResumeSection } from '@resume-builder/shared';

export interface BuilderViewState {
  resume: ResumeDocument;
  activeMode: 'form' | 'inline';
  undoDepth: number;
  redoDepth: number;
  draggingSectionId?: string;
}

export function selectTemplateForPreview(resume: ResumeDocument, templateId: string): ResumeDocument {
  return applyTemplateSelection(resume, templateId);
}

export function getResumeSectionInlineText(section: ResumeSection): string {
  if (isRecord(section.content) && typeof section.content.text === 'string') {
    return section.content.text;
  }
  if (isRecord(section.content) && Array.isArray(section.content.roles)) {
    return section.content.roles
      .map((role) => (isRecord(role) ? [role.title, role.company, ...(Array.isArray(role.bullets) ? role.bullets : [])].filter(Boolean).join('\n') : ''))
      .filter(Boolean)
      .join('\n\n');
  }
  return JSON.stringify(section.content, null, 2);
}

export function applyInlineSectionText(resume: ResumeDocument, sectionId: string, text: string): ResumeDocument {
  const now = new Date().toISOString();
  return {
    ...resume,
    content: {
      sections: resume.content.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              content: { text: text.trim() },
            }
          : section,
      ),
    },
    version: resume.version + 1,
    updatedAt: now === resume.updatedAt ? new Date(Date.now() + 1).toISOString() : now,
  };
}

export function buildApiUrl(apiBaseUrl: string, endpoint: string): string {
  return `${apiBaseUrl.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
