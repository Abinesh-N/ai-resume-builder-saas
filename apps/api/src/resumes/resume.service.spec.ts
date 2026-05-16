import assert from 'node:assert/strict';
import test from 'node:test';

import { createSampleResumeDocument } from '@resume-builder/shared';
import { ResumeService } from './resume.service.js';

test('switchTemplate preserves content while updating the selected template', () => {
  const service = new ResumeService();
  const resume = createSampleResumeDocument({ templateId: 'ats-core-classic' });
  service.save(resume);

  const switched = service.switchTemplate(resume.id, 'executive-boardroom');

  assert.equal(switched.templateId, 'executive-boardroom');
  assert.deepEqual(switched.content, resume.content);
});

test('create produces unique resume ids per request', () => {
  const service = new ResumeService();
  const first = service.create('user_123', 'First Resume');
  const second = service.create('user_123', 'Second Resume');

  assert.notEqual(first.id, second.id);
  assert.equal(first.userId, 'user_123');
  assert.equal(second.userId, 'user_123');
});

test('switchTemplate rejects unknown template ids', () => {
  const service = new ResumeService();
  const resume = service.create('user_123', 'Resume');

  assert.throws(() => service.switchTemplate(resume.id, 'missing-template'), /Unknown template/);
});
