import assert from 'node:assert/strict';
import test from 'node:test';

import { API_ROUTE_MANIFEST } from '../app.routes.js';

test('API route manifest exposes required production modules', () => {
  assert.deepEqual(
    [...new Set(API_ROUTE_MANIFEST.map((route) => route.module))],
    ['auth', 'users', 'resumes', 'templates', 'payments', 'pdf', 'ai'],
  );
  assert.ok(API_ROUTE_MANIFEST.some((route) => route.path === '/payments/verify'));
  assert.ok(API_ROUTE_MANIFEST.some((route) => route.path === '/pdf/:resumeId/export'));
});
