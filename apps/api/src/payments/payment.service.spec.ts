import assert from 'node:assert/strict';
import test from 'node:test';

import { PaymentService } from './payment.service.js';

test('verifyRazorpaySignature accepts a valid backend HMAC signature and records paid entitlement', () => {
  const service = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec', nodeEnv: 'development' });
  const order = service.createOrder('resume_123', 'user_123');
  const signature = service.createExpectedSignature(order.orderId, 'pay_456');

  assert.equal(
    service.verifyRazorpaySignature({
      razorpayOrderId: order.orderId,
      razorpayPaymentId: 'pay_456',
      razorpaySignature: signature,
      resumeId: 'resume_123',
    }, 'user_123'),
    true,
  );
  assert.equal(service.hasPaidPdfEntitlement('resume_123', 'user_123'), true);
});

test('createOrder generates unique order ids for rapid repeated requests', () => {
  const service = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec', nodeEnv: 'development' });
  const ids = new Set(Array.from({ length: 25 }, () => service.createOrder('resume_123', 'user_123').orderId));

  assert.equal(ids.size, 25);
});

test('verifyRazorpaySignature rejects a tampered payment id', () => {
  const service = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec', nodeEnv: 'development' });
  const order = service.createOrder('resume_123', 'user_123');
  const signature = service.createExpectedSignature(order.orderId, 'pay_456');

  assert.equal(
    service.verifyRazorpaySignature({
      razorpayOrderId: order.orderId,
      razorpayPaymentId: 'pay_tampered',
      razorpaySignature: signature,
      resumeId: 'resume_123',
    }, 'user_123'),
    false,
  );
});

test('verifyRazorpaySignature rejects missing signatures without throwing', () => {
  const service = new PaymentService({ keyId: 'rzp_test_local', keySecret: 'secret', webhookSecret: 'whsec', nodeEnv: 'development' });
  assert.equal(
    service.verifyRazorpaySignature({
      razorpayOrderId: 'order_123',
      razorpayPaymentId: 'pay_456',
      razorpaySignature: '',
      resumeId: 'resume_123',
    }, 'user_123'),
    false,
  );
});

test('production payment config fails closed when Razorpay secrets are missing', () => {
  assert.throws(
    () => new PaymentService({ keyId: '', keySecret: '', webhookSecret: '', nodeEnv: 'production' }),
    /Razorpay secrets are required/,
  );
});
