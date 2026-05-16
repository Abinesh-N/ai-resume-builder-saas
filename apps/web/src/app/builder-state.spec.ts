import assert from 'node:assert/strict';
import test from 'node:test';

import { createSampleResumeDocument } from '@resume-builder/shared';
import { applyInlineSectionText, buildApiUrl, selectTemplateForPreview } from './builder-state.js';

test('selectTemplateForPreview preserves canonical resume content', () => {
  const resume = createSampleResumeDocument({ templateId: 'ats-core-classic' });
  const beforeContent = JSON.stringify(resume.content);

  const next = selectTemplateForPreview(resume, 'minimal-quiet-grid');

  assert.equal(next.templateId, 'minimal-quiet-grid');
  assert.equal(JSON.stringify(next.content), beforeContent);
});

test('applyInlineSectionText stores a TipTap text edit in canonical resume content', () => {
  const resume = createSampleResumeDocument();

  const next = applyInlineSectionText(resume, 'summary', 'Edited product leadership summary.');

  const summary = next.content.sections.find((section) => section.id === 'summary');
  assert.deepEqual(summary?.content, { text: 'Edited product leadership summary.' });
  assert.equal(next.version, resume.version + 1);
  assert.notEqual(next.updatedAt, resume.updatedAt);
});

test('template switching after inline editing keeps canonical edited content', () => {
  const resume = createSampleResumeDocument({ templateId: 'ats-core-classic' });
  const edited = applyInlineSectionText(resume, 'summary', 'Template independent inline edit.');

  const switched = selectTemplateForPreview(edited, 'minimal-quiet-grid');

  const summary = switched.content.sections.find((section) => section.id === 'summary');
  assert.deepEqual(summary?.content, { text: 'Template independent inline edit.' });
  assert.equal(switched.templateId, 'minimal-quiet-grid');
});

test('buildApiUrl joins configured API base and shared endpoint', () => {
  assert.equal(buildApiUrl('http://localhost:3000/api', '/resumes'), 'http://localhost:3000/api/resumes');
  assert.equal(buildApiUrl('http://localhost:3000/api/', '/payments/verify'), 'http://localhost:3000/api/payments/verify');
});
