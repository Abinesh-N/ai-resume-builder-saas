import { Injectable, signal } from '@angular/core';
import { API_ENDPOINTS, createSampleResumeDocument, type AiAssistRequest, type ResumeDocument } from '@resume-builder/shared';
import { resumeTemplateCatalog } from '@resume-builder/templates';
import { buildApiUrl } from './builder-state.js';

@Injectable({ providedIn: 'root' })
export class ApiClientService {
  private readonly apiBaseUrl = 'http://localhost:3000';
  readonly resume = signal<ResumeDocument>(createSampleResumeDocument());
  readonly templates = signal(resumeTemplateCatalog);

  endpoint(path: string): string {
    return buildApiUrl(this.apiBaseUrl, path);
  }

  async listResumes() {
    return [{ id: this.resume().id, title: this.resume().title, templateId: this.resume().templateId, updatedAt: this.resume().updatedAt }];
  }

  async requestAiAssist(request: AiAssistRequest) {
    return {
      endpoint: this.endpoint(API_ENDPOINTS.ai.assist),
      provider: 'mock' as const,
      safeMock: true,
      suggestions: [`Mock suggestion for: ${request.text}`],
    };
  }
}
