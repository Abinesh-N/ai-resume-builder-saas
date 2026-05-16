import assert from 'node:assert/strict';
import test from 'node:test';

import { AiService } from './ai.service.js';

test('mock AI provider returns safe deterministic suggestions without an API key', async () => {
  const service = new AiService({ provider: 'mock', apiKey: '' });
  const response = await service.assist({
    resumeId: 'resume_123',
    instruction: 'improve-summary',
    text: 'built dashboards',
  });

  assert.equal(response.provider, 'mock');
  assert.equal(response.safeMock, true);
  assert.ok(response.suggestions[0].includes('built dashboards'));
});
