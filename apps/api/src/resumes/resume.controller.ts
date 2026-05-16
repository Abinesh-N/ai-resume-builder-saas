import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ResumeService } from './resume.service.js';

@Controller('resumes')
export class ResumeController {
  constructor(private readonly resumes: ResumeService) {}

  @Get()
  list() {
    return this.resumes.list();
  }

  @Get(':resumeId')
  get(@Param('resumeId') resumeId: string) {
    return this.resumes.getById(resumeId);
  }

  @Post()
  create() {
    return this.resumes.save(this.resumes.getById('resume_sample'));
  }

  @Patch(':resumeId/template')
  switchTemplate(@Param('resumeId') resumeId: string, @Body() body: { templateId: string }) {
    return this.resumes.switchTemplate(resumeId, body.templateId);
  }
}
