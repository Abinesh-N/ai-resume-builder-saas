import * as assert from 'node:assert/strict';
import { test } from 'node:test';

import { resumeTemplateCatalog, TEMPLATE_TARGET_COUNT, type ResumeTemplateCategory } from './index.js';

const EXPECTED_CATEGORIES: ResumeTemplateCategory[] = ['ats-friendly', 'modern', 'creative', 'minimal', 'executive'];

test('template catalog contains 50 unique templates across the required categories', () => {
  assert.equal(resumeTemplateCatalog.length, TEMPLATE_TARGET_COUNT);
  assert.equal(new Set(resumeTemplateCatalog.map((template) => template.slug)).size, TEMPLATE_TARGET_COUNT);

  for (const category of EXPECTED_CATEGORIES) {
    assert.equal(
      resumeTemplateCatalog.filter((template) => template.category === category).length,
      10,
      `${category} should include 10 templates`,
    );
  }
});

test('template manifests reference canonical resume section slots instead of mutating content', () => {
  for (const template of resumeTemplateCatalog) {
    assert.ok(template.supportsDirectEditing, `${template.slug} should support direct template editing`);
    assert.ok(template.layout.sectionOrder.includes('experience'), `${template.slug} should render experience content`);
    assert.ok(template.layout.slots.header.includes('basics'), `${template.slug} should render canonical basics in the header`);
    assert.ok(template.constraints.printCssRequired, `${template.slug} should declare print CSS requirements for exact PDF output`);
  }
});
