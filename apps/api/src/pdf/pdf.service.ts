import { ForbiddenException, Injectable } from '@nestjs/common';
import type { PdfExportResponse } from '@resume-builder/shared';
import { PaymentService } from '../payments/payment.service.js';

@Injectable()
export class PdfService {
  constructor(private readonly payments: PaymentService) {}

  async createExport(resumeId: string, userId = 'user_local'): Promise<PdfExportResponse> {
    if (!this.payments.hasPaidPdfEntitlement(resumeId, userId)) {
      throw new ForbiddenException('Payment verification required before PDF export');
    }
    const exportId = `pdf_${Date.now().toString(36)}`;
    return {
      exportId,
      resumeId,
      downloadUrl: `/exports/${exportId}.pdf`,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    };
  }

  renderHtmlShell(html: string): string {
    return `<!doctype html><html><head><meta charset="utf-8"><style>@page{size:A4;margin:0}body{margin:0}</style></head><body>${html}</body></html>`;
  }
}
