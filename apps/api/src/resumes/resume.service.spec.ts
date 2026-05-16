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
