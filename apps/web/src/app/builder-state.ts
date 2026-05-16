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

export function buildApiUrl(apiBaseUrl: string, endpoint: string): string {
  return `${apiBaseUrl.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;
}
