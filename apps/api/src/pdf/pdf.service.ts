import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import puppeteer from 'puppeteer';

import { normalizeResumeSectionOrder, type PdfExportResponse, type ResumeDocument, type ResumeSection } from '@resume-builder/shared';
import { PaymentService } from '../payments/payment.service.js';
import { ResumeService } from '../resumes/resume.service.js';

export const PDF_EXPORT_OPTIONS = 'PDF_EXPORT_OPTIONS';

export interface PdfExportOptions {
  exportDir?: string;
  disableBrowser?: boolean;
  exportTtlMs?: number;
}

export interface PdfExportArtifact {
  exportId: string;
  resumeId: string;
  userId: string;
  filePath: string;
  fileName: string;
  contentType: 'application/pdf';
  expiresAt: string;
}

@Injectable()
export class PdfService {
  private readonly exports = new Map<string, PdfExportArtifact>();
  private readonly exportDir: string;

  constructor(
    private readonly payments: PaymentService,
    private readonly resumes: ResumeService = new ResumeService(),
    private readonly options: PdfExportOptions = {},
  ) {
    this.exportDir = options.exportDir ?? process.env.PDF_EXPORT_DIR ?? join(tmpdir(), 'resume-builder-saas-exports');
  }

  async createExport(resumeId: string, userId = 'user_local'): Promise<PdfExportResponse> {
    if (!this.payments.hasPaidPdfEntitlement(resumeId, userId)) {
      throw new ForbiddenException('Payment verification required before PDF export');
    }
    const resume = this.resumes.getByIdForUser(resumeId, userId);
    const exportId = `pdf_${randomUUID().replace(/-/g, '').slice(0, 16)}`;
    const expiresAt = new Date(Date.now() + (this.options.exportTtlMs ?? 15 * 60 * 1000)).toISOString();
    await mkdir(this.exportDir, { recursive: true });
    const filePath = join(this.exportDir, `${exportId}.pdf`);
    const html = this.renderResumeHtml(resume);
    const pdf = await this.renderPdfArtifact(html, resume);
    await writeFile(filePath, pdf);
    this.exports.set(exportId, {
      exportId,
      resumeId,
      userId,
      filePath,
      fileName: `${exportId}.pdf`,
      contentType: 'application/pdf',
      expiresAt,
    });
    return {
      exportId,
      resumeId,
      downloadUrl: `/pdf/exports/${exportId}/download`,
      expiresAt,
    };
  }

  resolveExport(exportId: string, userId = 'user_local'): PdfExportArtifact {
    const artifact = this.exports.get(exportId);
    if (!artifact || artifact.userId !== userId) {
      throw new NotFoundException(`PDF export ${exportId} not found`);
    }
    if (Date.parse(artifact.expiresAt) <= Date.now()) {
      this.exports.delete(exportId);
      void rm(artifact.filePath, { force: true });
      throw new NotFoundException(`PDF export ${exportId} expired`);
    }
    return artifact;
  }

  renderHtmlShell(html: string): string {
    return `<!doctype html><html><head><meta charset="utf-8"><style>@page{size:A4;margin:0}body{margin:0}</style></head><body>${html}</body></html>`;
  }

  private async renderPdfArtifact(html: string, resume: ResumeDocument): Promise<Buffer> {
    if (!this.options.disableBrowser && process.env.PDF_EXPORT_DISABLE_BROWSER !== '1') {
      try {
        const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
        try {
          const page = await browser.newPage();
          await page.setContent(this.renderHtmlShell(html), { waitUntil: 'load' });
          return Buffer.from(await page.pdf({ format: 'A4', printBackground: true }));
        } finally {
          await browser.close();
        }
      } catch {
        // Local QA machines may not have a compatible browser binary; fall through to deterministic PDF artifact.
      }
    }
    return this.renderDeterministicFallbackPdf(resume);
  }

  private renderResumeHtml(resume: ResumeDocument): string {
    const sections = normalizeResumeSectionOrder(resume)
      .map((section) => `<section><h2>${escapeHtml(section.title)}</h2><p>${escapeHtml(sectionToText(section)).replace(/\n/g, '<br>')}</p></section>`)
      .join('');
    return `<main class="resume-pdf" data-template="${escapeHtml(resume.templateId)}"><h1>${escapeHtml(resume.basics.fullName)}</h1><p>${escapeHtml(resume.basics.headline)} · ${escapeHtml(resume.basics.email)}</p>${sections}</main>`;
  }

  private renderDeterministicFallbackPdf(resume: ResumeDocument): Buffer {
    const text = [
      `Resume PDF Export`,
      `Template: ${resume.templateId}`,
      `${resume.basics.fullName} — ${resume.basics.headline}`,
      ...normalizeResumeSectionOrder(resume).map((section) => `${section.title}: ${sectionToText(section)}`),
    ].join('\n');
    const escapedText = escapePdfText(text).replace(/\n/g, ') Tj\n0 -16 Td\n(');
    const stream = `BT /F1 12 Tf 48 790 Td (${escapedText}) Tj ET`;
    const objects = [
      '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
      '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
      '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj',
      '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
      `5 0 obj << /Length ${Buffer.byteLength(stream)} >> stream\n${stream}\nendstream endobj`,
    ];
    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    for (const object of objects) {
      offsets.push(Buffer.byteLength(pdf));
      pdf += `${object}\n`;
    }
    const xrefOffset = Buffer.byteLength(pdf);
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    pdf += offsets.slice(1).map((offset) => `${offset.toString().padStart(10, '0')} 00000 n \n`).join('');
    pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
    return Buffer.from(pdf, 'utf8');
  }
}

function sectionToText(section: ResumeSection): string {
  if (isRecord(section.content) && typeof section.content.text === 'string') {
    return section.content.text;
  }
  if (isRecord(section.content) && Array.isArray(section.content.roles)) {
    return section.content.roles
      .map((role) => (isRecord(role) ? [role.title, role.company, ...(Array.isArray(role.bullets) ? role.bullets : [])].filter(Boolean).join('\n') : ''))
      .filter(Boolean)
      .join('\n\n');
  }
  return JSON.stringify(section.content, null, 2);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escapePdfText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}
