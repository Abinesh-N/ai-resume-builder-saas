import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { PaymentService } from '../payments/payment.service.js';
import { PdfService } from './pdf.service.js';

test('createExport requires a verified paid entitlement for the resume and user', async () => {
  const payments = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec', nodeEnv: 'development' });
  const pdf = new PdfService(payments);

  await assert.rejects(() => pdf.createExport('resume_sample', 'user_123'), /Payment verification required/);

  const order = payments.createOrder('resume_sample', 'user_123');
  const signature = payments.createExpectedSignature(order.orderId, 'pay_456');
  payments.verifyRazorpaySignature({
    razorpayOrderId: order.orderId,
    razorpayPaymentId: 'pay_456',
    razorpaySignature: signature,
    resumeId: 'resume_sample',
  }, 'user_123');

  const result = await pdf.createExport('resume_sample', 'user_123');
  assert.equal(result.resumeId, 'resume_sample');
});

test('createExport writes a paid PDF fallback artifact and returns a download URL', async () => {
  const exportDir = await mkdtemp(join(tmpdir(), 'resume-pdf-export-'));
  try {
    const payments = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec', nodeEnv: 'development' });
    const pdf = new PdfService(payments, undefined, { exportDir, disableBrowser: true });
    const order = payments.createOrder('resume_sample', 'user_123');
    const signature = payments.createExpectedSignature(order.orderId, 'pay_456');
    payments.verifyRazorpaySignature({
      razorpayOrderId: order.orderId,
      razorpayPaymentId: 'pay_456',
      razorpaySignature: signature,
      resumeId: 'resume_sample',
    }, 'user_123');

    const result = await pdf.createExport('resume_sample', 'user_123');
    const artifact = pdf.resolveExport(result.exportId, 'user_123');

    assert.equal(result.resumeId, 'resume_sample');
    assert.match(result.downloadUrl, new RegExp(`/pdf/exports/${result.exportId}/download$`));
    assert.equal(artifact.contentType, 'application/pdf');
    assert.equal(artifact.fileName, `${result.exportId}.pdf`);
    assert.equal((await stat(artifact.filePath)).isFile(), true);
    assert.match(await readFile(artifact.filePath, 'utf8'), /^%PDF-1\.4/);
  } finally {
    await rm(exportDir, { force: true, recursive: true });
  }
});

test('resolveExport rejects expired export artifacts', async () => {
  const exportDir = await mkdtemp(join(tmpdir(), 'resume-pdf-expired-'));
  try {
    const payments = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec', nodeEnv: 'development' });
    const pdf = new PdfService(payments, undefined, { exportDir, disableBrowser: true, exportTtlMs: -1 });
    const order = payments.createOrder('resume_sample', 'user_123');
    const signature = payments.createExpectedSignature(order.orderId, 'pay_456');
    payments.verifyRazorpaySignature({
      razorpayOrderId: order.orderId,
      razorpayPaymentId: 'pay_456',
      razorpaySignature: signature,
      resumeId: 'resume_sample',
    }, 'user_123');

    const result = await pdf.createExport('resume_sample', 'user_123');

    assert.throws(() => pdf.resolveExport(result.exportId, 'user_123'), /PDF export .* expired/);
  } finally {
    await rm(exportDir, { force: true, recursive: true });
  }
});

test('resolveExport rejects unknown export ids', () => {
  const payments = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec', nodeEnv: 'development' });
  const pdf = new PdfService(payments, undefined, { disableBrowser: true });

  assert.throws(() => pdf.resolveExport('pdf_missing', 'user_123'), /PDF export pdf_missing not found/);
});
