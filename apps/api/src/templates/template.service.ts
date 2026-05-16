import { Injectable } from '@nestjs/common';
import { resumeTemplateCatalog } from '@resume-builder/templates';

@Injectable()
export class TemplateService {
  list() {
    return resumeTemplateCatalog;
  }

  findById(templateId: string) {
    return resumeTemplateCatalog.find((template) => template.id === templateId || template.slug === templateId);
  }
}
