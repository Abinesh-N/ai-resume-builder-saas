import assert from 'node:assert/strict';
import test from 'node:test';

import {
  API_ENDPOINTS,
  PDF_PRICE_INR,
  applyTemplateSelection,
  createSampleResumeDocument,
  getBuilderRouteForResume,
  normalizeResumeSectionOrder,
  type ResumeDocument,
} from './index.js';

test('applyTemplateSelection changes template metadata without mutating canonical resume content', () => {
  const original = createSampleResumeDocument({ templateId: 'ats-core-classic' });
  const beforeContent = JSON.stringify(original.content);

  const switched = applyTemplateSelection(original, 'modern-product-story');

  assert.equal(switched.templateId, 'modern-product-story');
  assert.equal(JSON.stringify(original.content), beforeContent);
  assert.equal(JSON.stringify(switched.content), beforeContent);
  assert.notEqual(switched.updatedAt, original.updatedAt);
});

test('normalizeResumeSectionOrder returns sections sorted by stable order without losing ids', () => {
  const resume: ResumeDocument = createSampleResumeDocument({
    sections: [
      { id: 'skills', type: 'skills', title: 'Skills', content: { groups: [] }, order: 2 },
      { id: 'summary', type: 'summary', title: 'Summary', content: { text: 'Builder' }, order: 1 },
    ],
  });

  const ordered = normalizeResumeSectionOrder(resume);

  assert.deepEqual(
    ordered.map((section) => section.id),
    ['summary', 'skills'],
  );
  assert.deepEqual(
    resume.content.sections.map((section) => section.id),
    ['skills', 'summary'],
  );
});

test('shared API endpoints match expected backend route prefixes', () => {
  assert.equal(API_ENDPOINTS.auth.login, '/auth/login');
  assert.equal(API_ENDPOINTS.resumes.byId('resume_123'), '/resumes/resume_123');
  assert.equal(API_ENDPOINTS.payments.verify, '/payments/verify');
  assert.equal(API_ENDPOINTS.pdf.export('resume_123'), '/pdf/resume_123/export');
  assert.equal(API_ENDPOINTS.ai.assist, '/ai/assist');
  assert.equal(getBuilderRouteForResume('resume_123'), '/builder/resume_123');
  assert.equal(PDF_PRICE_INR, 10);
});
