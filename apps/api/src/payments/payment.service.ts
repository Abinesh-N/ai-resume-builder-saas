import { BadRequestException, Injectable } from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'node:crypto';

import { PDF_PRICE_INR, type CreatePaymentOrderResponse, type VerifyPaymentRequest } from '@resume-builder/shared';

export interface RazorpayLocalConfig {
  keyId: string;
  keySecret: string;
  webhookSecret: string;
  nodeEnv: string;
}

interface LocalPaymentRecord {
  orderId: string;
  paymentId?: string;
  resumeId: string;
  userId: string;
  amountInr: typeof PDF_PRICE_INR;
  currency: 'INR';
  status: 'created' | 'paid' | 'failed';
}

@Injectable()
export class PaymentService {
  private readonly payments = new Map<string, LocalPaymentRecord>();

  constructor(private readonly config: RazorpayLocalConfig = readPaymentConfig()) {
    if (this.config.nodeEnv === 'production' && (!this.config.keyId || !this.config.keySecret || !this.config.webhookSecret)) {
      throw new Error('Razorpay secrets are required in production');
    }
  }

  createOrder(resumeId: string, userId = 'user_local'): CreatePaymentOrderResponse {
    if (!resumeId) {
      throw new BadRequestException('resumeId is required');
    }
    const suffix = Buffer.from(`${resumeId}:${userId}:${Date.now()}`).toString('base64url').slice(0, 16);
    const orderId = `order_local_${suffix}`;
    this.payments.set(orderId, {
      orderId,
      resumeId,
      userId,
      amountInr: PDF_PRICE_INR,
      currency: 'INR',
      status: 'created',
    });
    return {
      orderId,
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

  verifyRazorpaySignature(request: VerifyPaymentRequest, userId = 'user_local'): boolean {
    const record = this.payments.get(request.razorpayOrderId);
    if (!record || record.resumeId !== request.resumeId || record.userId !== userId || record.amountInr !== PDF_PRICE_INR) {
      return false;
    }
    const actual = request.razorpaySignature;
    if (!request.razorpayOrderId || !request.razorpayPaymentId || !actual) {
      return false;
    }
    const expected = this.createExpectedSignature(request.razorpayOrderId, request.razorpayPaymentId);
    if (expected.length !== actual.length) {
      return false;
    }
    const verified = timingSafeEqual(Buffer.from(expected, 'utf8'), Buffer.from(actual, 'utf8'));
    if (verified) {
      this.payments.set(record.orderId, { ...record, paymentId: request.razorpayPaymentId, status: 'paid' });
    }
    return verified;
  }

  hasPaidPdfEntitlement(resumeId: string, userId: string): boolean {
    return [...this.payments.values()].some(
      (payment) => payment.resumeId === resumeId && payment.userId === userId && payment.amountInr === PDF_PRICE_INR && payment.status === 'paid',
    );
  }
}

function readPaymentConfig(): RazorpayLocalConfig {
  const nodeEnv = process.env.NODE_ENV ?? 'development';
  const allowLocalMock = nodeEnv !== 'production';
  return {
    keyId: process.env.RAZORPAY_KEY_ID ?? (allowLocalMock ? 'rzp_test_local_mock' : ''),
    keySecret: process.env.RAZORPAY_KEY_SECRET ?? (allowLocalMock ? 'local_mock_secret' : ''),
    webhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET ?? (allowLocalMock ? 'local_mock_webhook_secret' : ''),
    nodeEnv,
  };
}
