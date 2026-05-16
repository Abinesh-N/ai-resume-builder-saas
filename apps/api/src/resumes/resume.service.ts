import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import {
  applyTemplateSelection,
  createSampleResumeDocument,
  normalizeResumeSectionOrder,
  type ResumeDocument,
  type ResumeListItem,
} from '@resume-builder/shared';
import { resumeTemplateCatalog } from '@resume-builder/templates';

@Injectable()
export class ResumeService {
  private readonly resumes = new Map<string, ResumeDocument>();
  private readonly templateIds = new Set(resumeTemplateCatalog.map((template) => template.id));

  constructor() {
    const sample = createSampleResumeDocument();
    this.resumes.set(sample.id, sample);
  }

  list(userId = 'user_local'): ResumeListItem[] {
    return [...this.resumes.values()].filter((resume) => resume.userId === userId || resume.userId === 'user_sample').map((resume) => ({
      id: resume.id,
      title: resume.title,
      templateId: resume.templateId,
      updatedAt: resume.updatedAt,
    }));
  }

  create(userId: string, title: string): ResumeDocument {
    const now = new Date().toISOString();
    const resume = createSampleResumeDocument({
      id: `resume_${randomUUID()}`,
      userId,
      title: title || 'Untitled Resume',
      createdAt: now,
      updatedAt: now,
    });
    this.resumes.set(resume.id, resume);
    return resume;
  }

  getById(resumeId: string): ResumeDocument {
    const resume = this.resumes.get(resumeId);
    if (!resume) {
      throw new NotFoundException(`Resume ${resumeId} not found`);
    }
    return {
      ...resume,
      content: { sections: normalizeResumeSectionOrder(resume) },
    };
  }

  getByIdForUser(resumeId: string, userId = 'user_local'): ResumeDocument {
    const resume = this.getById(resumeId);
    if (resume.userId !== userId && resume.userId !== 'user_sample') {
      throw new NotFoundException(`Resume ${resumeId} not found`);
    }
    return resume;
  }

  save(resume: ResumeDocument): ResumeDocument {
    if (!this.templateIds.has(resume.templateId)) {
      throw new BadRequestException(`Unknown template: ${resume.templateId}`);
    }
    this.resumes.set(resume.id, resume);
    return resume;
  }

  switchTemplate(resumeId: string, templateId: string): ResumeDocument {
    return this.switchTemplateForUser(resumeId, templateId);
  }

  switchTemplateForUser(resumeId: string, templateId: string, userId = 'user_local'): ResumeDocument {
    if (!this.templateIds.has(templateId)) {
      throw new BadRequestException(`Unknown template: ${templateId}`);
    }
    const resume = this.getByIdForUser(resumeId, userId);
    const switched = applyTemplateSelection(resume, templateId);
    this.resumes.set(resumeId, switched);
    return switched;
  }
}
