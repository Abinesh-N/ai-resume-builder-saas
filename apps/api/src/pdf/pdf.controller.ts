import { Controller, Param, Post, UseGuards } from '@nestjs/common';
import { CurrentUserId } from '../auth/current-user.decorator.js';
import { DevAuthGuard } from '../auth/dev-auth.guard.js';
import { PdfService } from './pdf.service.js';

@UseGuards(DevAuthGuard)
@Controller('pdf')
export class PdfController {
  constructor(private readonly pdf: PdfService) {}

  @Post(':resumeId/export')
  export(@Param('resumeId') resumeId: string, @CurrentUserId() userId = 'user_local') {
    return this.pdf.createExport(resumeId, userId);
  }
}
