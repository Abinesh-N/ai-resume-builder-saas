import { Controller, Get, Param } from '@nestjs/common';
import { TemplateService } from './template.service.js';

@Controller('templates')
export class TemplateController {
  constructor(private readonly templates: TemplateService) {}

  @Get()
  list() {
    return this.templates.list();
  }

  @Get(':templateId')
  get(@Param('templateId') templateId: string) {
    return this.templates.findById(templateId);
  }
}
