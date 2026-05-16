import { Injectable, NotFoundException } from '@nestjs/common';

import {
  applyTemplateSelection,
  createSampleResumeDocument,
  normalizeResumeSectionOrder,
  type ResumeDocument,
  type ResumeListItem,
} from '@resume-builder/shared';

@Injectable()
export class ResumeService {
  private readonly resumes = new Map<string, ResumeDocument>();

  constructor() {
    const sample = createSampleResumeDocument();
    this.resumes.set(sample.id, sample);
  }

  list(): ResumeListItem[] {
    return [...this.resumes.values()].map((resume) => ({
      id: resume.id,
      title: resume.title,
      templateId: resume.templateId,
      updatedAt: resume.updatedAt,
    }));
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

  save(resume: ResumeDocument): ResumeDocument {
    this.resumes.set(resume.id, resume);
    return resume;
  }

  switchTemplate(resumeId: string, templateId: string): ResumeDocument {
    const resume = this.getById(resumeId);
    const switched = applyTemplateSelection(resume, templateId);
    this.resumes.set(resumeId, switched);
    return switched;
  }
}
