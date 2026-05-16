import assert from 'node:assert/strict';
import test from 'node:test';

import { ResumeController } from './resume.controller.js';
import { ResumeService } from './resume.service.js';

test('ResumeController.create delegates to service create and returns unique resumes for the user', () => {
  const controller = new ResumeController(new ResumeService());

  const first = controller.create('user_123', { title: 'First' });
  const second = controller.create('user_123', { title: 'Second' });

  assert.notEqual(first.id, second.id);
  assert.equal(first.title, 'First');
  assert.equal(second.title, 'Second');
  assert.equal(first.userId, 'user_123');
});
