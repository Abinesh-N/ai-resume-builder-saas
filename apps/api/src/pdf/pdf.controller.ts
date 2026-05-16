import { Controller, Get, Param, Post, Res, UseGuards } from '@nestjs/common';
import { createReadStream } from 'node:fs';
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

  @Get('exports/:exportId/download')
  download(@Param('exportId') exportId: string, @CurrentUserId() userId = 'user_local', @Res() response: any) {
    const artifact = this.pdf.resolveExport(exportId, userId);
    response.setHeader('Content-Type', artifact.contentType);
    response.setHeader('Content-Disposition', `attachment; filename="${artifact.fileName}"`);
    return createReadStream(artifact.filePath).pipe(response);
  }
}
