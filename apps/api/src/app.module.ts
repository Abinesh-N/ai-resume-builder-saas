import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { requiredJwtSecret } from './auth/dev-auth.guard.js';

import { AiController } from './ai/ai.controller.js';
import { AiService } from './ai/ai.service.js';
import { AuthController } from './auth/auth.controller.js';
import { DevAuthGuard } from './auth/dev-auth.guard.js';
import { PaymentController } from './payments/payment.controller.js';
import { PaymentService } from './payments/payment.service.js';
import { PdfController } from './pdf/pdf.controller.js';
import { PdfService } from './pdf/pdf.service.js';
import { ResumeController } from './resumes/resume.controller.js';
import { ResumeService } from './resumes/resume.service.js';
import { TemplateController } from './templates/template.controller.js';
import { TemplateService } from './templates/template.service.js';
import { UsersController } from './users/users.controller.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), JwtModule.register({ secret: requiredJwtSecret() })],
  controllers: [AuthController, UsersController, ResumeController, TemplateController, PaymentController, PdfController, AiController],
  providers: [
    ResumeService,
    TemplateService,
    PaymentService,
    {
      provide: PdfService,
      useFactory: (payments: PaymentService, resumes: ResumeService) => new PdfService(payments, resumes),
      inject: [PaymentService, ResumeService],
    },
    AiService,
    DevAuthGuard,
  ],
})
export class AppModule {}
