import { Injectable, NotFoundException } from '@nestjs/common';
import { resumeTemplateCatalog } from '@resume-builder/templates';

@Injectable()
export class TemplateService {
  list() {
    return resumeTemplateCatalog;
  }

  findById(templateId: string) {
    const template = resumeTemplateCatalog.find((candidate) => candidate.id === templateId || candidate.slug === templateId);
    if (!template) {
      throw new NotFoundException(`Template ${templateId} not found`);
    }
    return template;
  }
}
