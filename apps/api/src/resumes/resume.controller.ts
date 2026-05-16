import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { CurrentUserId } from '../auth/current-user.decorator.js';
import { DevAuthGuard } from '../auth/dev-auth.guard.js';
import { ResumeService } from './resume.service.js';

@UseGuards(DevAuthGuard)
@Controller('resumes')
export class ResumeController {
  constructor(private readonly resumes: ResumeService) {}

  @Get()
  list(@CurrentUserId() userId = 'user_local') {
    return this.resumes.list(userId);
  }

  @Get(':resumeId')
  get(@Param('resumeId') resumeId: string, @CurrentUserId() userId = 'user_local') {
    return this.resumes.getByIdForUser(resumeId, userId);
  }

  @Post()
  create(@CurrentUserId() userId = 'user_local', @Body() body: { title?: string } = {}) {
    return this.resumes.create(userId, body.title ?? 'Untitled Resume');
  }

  @Patch(':resumeId/template')
  switchTemplate(@Param('resumeId') resumeId: string, @Body() body: { templateId: string }, @CurrentUserId() userId = 'user_local') {
    return this.resumes.switchTemplateForUser(resumeId, body.templateId, userId);
  }
}
