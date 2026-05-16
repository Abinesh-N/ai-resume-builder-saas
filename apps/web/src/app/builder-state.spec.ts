import assert from 'node:assert/strict';
import test from 'node:test';

import { createSampleResumeDocument } from '@resume-builder/shared';
import { buildApiUrl, selectTemplateForPreview } from './builder-state.js';

test('selectTemplateForPreview preserves canonical resume content', () => {
  const resume = createSampleResumeDocument({ templateId: 'ats-core-classic' });
  const beforeContent = JSON.stringify(resume.content);

  const next = selectTemplateForPreview(resume, 'minimal-quiet-grid');

  assert.equal(next.templateId, 'minimal-quiet-grid');
  assert.equal(JSON.stringify(next.content), beforeContent);
});

test('buildApiUrl joins configured API base and shared endpoint', () => {
  assert.equal(buildApiUrl('http://localhost:3000/api', '/resumes'), 'http://localhost:3000/api/resumes');
  assert.equal(buildApiUrl('http://localhost:3000/api/', '/payments/verify'), 'http://localhost:3000/api/payments/verify');
});
