import { Injectable } from '@nestjs/common';
import type { PdfExportResponse } from '@resume-builder/shared';

@Injectable()
export class PdfService {
  async createExport(resumeId: string): Promise<PdfExportResponse> {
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
