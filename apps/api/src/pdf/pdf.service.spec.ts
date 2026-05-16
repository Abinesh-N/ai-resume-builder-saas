import assert from 'node:assert/strict';
import test from 'node:test';

import { PaymentService } from '../payments/payment.service.js';
import { PdfService } from './pdf.service.js';

test('createExport requires a verified paid entitlement for the resume and user', async () => {
  const payments = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec', nodeEnv: 'development' });
  const pdf = new PdfService(payments);

  await assert.rejects(() => pdf.createExport('resume_123', 'user_123'), /Payment verification required/);

  const order = payments.createOrder('resume_123', 'user_123');
  const signature = payments.createExpectedSignature(order.orderId, 'pay_456');
  payments.verifyRazorpaySignature({
    razorpayOrderId: order.orderId,
    razorpayPaymentId: 'pay_456',
    razorpaySignature: signature,
    resumeId: 'resume_123',
  }, 'user_123');

  const result = await pdf.createExport('resume_123', 'user_123');
  assert.equal(result.resumeId, 'resume_123');
});
