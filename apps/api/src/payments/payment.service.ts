import { Injectable } from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'node:crypto';

import { PDF_PRICE_INR, type CreatePaymentOrderResponse, type VerifyPaymentRequest } from '@resume-builder/shared';

export interface RazorpayLocalConfig {
  keyId: string;
  keySecret: string;
  webhookSecret: string;
}

@Injectable()
export class PaymentService {
  constructor(private readonly config: RazorpayLocalConfig = readPaymentConfig()) {}

  createOrder(resumeId: string): CreatePaymentOrderResponse {
    const suffix = Buffer.from(`${resumeId}:${Date.now()}`).toString('base64url').slice(0, 16);
    return {
      orderId: `order_local_${suffix}`,
      amountInr: PDF_PRICE_INR,
      currency: 'INR',
      razorpayKeyId: this.config.keyId,
    };
  }

  createExpectedSignature(razorpayOrderId: string, razorpayPaymentId: string): string {
    return createHmac('sha256', this.config.keySecret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex');
  }

  verifyRazorpaySignature(request: VerifyPaymentRequest): boolean {
    const expected = this.createExpectedSignature(request.razorpayOrderId, request.razorpayPaymentId);
    const actual = request.razorpaySignature;
    if (expected.length !== actual.length) {
      return false;
    }
    return timingSafeEqual(Buffer.from(expected, 'utf8'), Buffer.from(actual, 'utf8'));
  }
}

function readPaymentConfig(): RazorpayLocalConfig {
  return {
    keyId: process.env.RAZORPAY_KEY_ID ?? 'rzp_test_local_mock',
    keySecret: process.env.RAZORPAY_KEY_SECRET ?? 'local_mock_secret',
    webhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET ?? 'local_mock_webhook_secret',
  };
}
