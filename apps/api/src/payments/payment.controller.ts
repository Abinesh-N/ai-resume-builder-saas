import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import type { VerifyPaymentRequest } from '@resume-builder/shared';
import { CurrentUserId } from '../auth/current-user.decorator.js';
import { DevAuthGuard } from '../auth/dev-auth.guard.js';
import { PaymentService } from './payment.service.js';

@UseGuards(DevAuthGuard)
@Controller('payments')
export class PaymentController {
  constructor(private readonly payments: PaymentService) {}

  @Post('orders')
  createOrder(@Body() body: { resumeId: string }, @CurrentUserId() userId = 'user_local') {
    return this.payments.createOrder(body.resumeId, userId);
  }

  @Post('verify')
  verify(@Body() body: VerifyPaymentRequest, @CurrentUserId() userId = 'user_local') {
    return { verified: this.payments.verifyRazorpaySignature(body, userId) };
  }
}
