import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import type { AiAssistRequest } from '@resume-builder/shared';
import { AiService } from './ai.service.js';
import { DevAuthGuard } from '../auth/dev-auth.guard.js';

@UseGuards(DevAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Post('assist')
  assist(@Body() body: AiAssistRequest) {
    return this.ai.assist(body);
  }
}
