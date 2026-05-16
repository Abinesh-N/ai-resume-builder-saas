import { applyTemplateSelection, type ResumeDocument } from '@resume-builder/shared';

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
