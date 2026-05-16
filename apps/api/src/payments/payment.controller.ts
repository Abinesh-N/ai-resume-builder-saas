import { Body, Controller, Post } from '@nestjs/common';
import type { VerifyPaymentRequest } from '@resume-builder/shared';
import { PaymentService } from './payment.service.js';

@Controller('payments')
export class PaymentController {
  constructor(private readonly payments: PaymentService) {}

  @Post('orders')
  createOrder(@Body() body: { resumeId: string }) {
    return this.payments.createOrder(body.resumeId);
  }

  @Post('verify')
  verify(@Body() body: VerifyPaymentRequest) {
    return { verified: this.payments.verifyRazorpaySignature(body) };
  }
}
