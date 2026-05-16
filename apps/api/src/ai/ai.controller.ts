import { Body, Controller, Post } from '@nestjs/common';
import type { AiAssistRequest } from '@resume-builder/shared';
import { AiService } from './ai.service.js';

@Controller('ai')
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Post('assist')
  assist(@Body() body: AiAssistRequest) {
    return this.ai.assist(body);
  }
}
