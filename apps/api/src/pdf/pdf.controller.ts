import { UseGuards, Controller, Param, Post } from '@nestjs/common';
import { PdfService } from './pdf.service.js';
import { DevAuthGuard } from '../auth/dev-auth.guard.js';

@UseGuards(DevAuthGuard)
@Controller('pdf')
export class PdfController {
  constructor(private readonly pdf: PdfService) {}

  @Post(':resumeId/export')
  export(@Param('resumeId') resumeId: string) {
    return this.pdf.createExport(resumeId);
  }
}
