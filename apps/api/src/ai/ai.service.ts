import { Injectable } from '@nestjs/common';

import type { AiAssistRequest, AiAssistResponse, AiProvider } from '@resume-builder/shared';

export interface AiConfig {
  provider: AiProvider;
  apiKey: string;
}

@Injectable()
export class AiService {
  constructor(private readonly config: AiConfig = readAiConfig()) {}

  async assist(request: AiAssistRequest): Promise<AiAssistResponse> {
    if (!this.config.apiKey || this.config.provider === 'mock') {
      return {
        provider: 'mock',
        safeMock: true,
        suggestions: [
          `Strengthen this ${request.instruction} text with measurable outcomes: ${request.text}`,
          'Add role-specific keywords from the target job description while preserving factual accuracy.',
          'Prefer concise action verbs, metrics, and business impact over generic claims.',
        ],
      };
    }

    return {
      provider: this.config.provider,
      safeMock: false,
      suggestions: ['External AI provider integration point configured; call adapter here in production.'],
    };
  }
}

function readAiConfig(): AiConfig {
  return {
    provider: (process.env.AI_PROVIDER as AiProvider | undefined) ?? 'mock',
    apiKey: process.env.AI_API_KEY ?? '',
  };
}
