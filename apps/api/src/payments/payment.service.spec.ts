import assert from 'node:assert/strict';
import test from 'node:test';

import { PaymentService } from './payment.service.js';

test('verifyRazorpaySignature accepts a valid backend HMAC signature', () => {
  const service = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec' });
  const signature = service.createExpectedSignature('order_123', 'pay_456');

  assert.equal(
    service.verifyRazorpaySignature({
      razorpayOrderId: 'order_123',
      razorpayPaymentId: 'pay_456',
      razorpaySignature: signature,
      resumeId: 'resume_123',
    }),
    true,
  );
});

test('verifyRazorpaySignature rejects a tampered payment id', () => {
  const service = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec' });
  const signature = service.createExpectedSignature('order_123', 'pay_456');

  assert.equal(
    service.verifyRazorpaySignature({
      razorpayOrderId: 'order_123',
      razorpayPaymentId: 'pay_tampered',
      razorpaySignature: signature,
      resumeId: 'resume_123',
    }),
    false,
  );
});
