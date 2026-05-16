import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const required = [
  'PLAN.md',
  'DECISIONS.md',
  '.gitignore',
  '.env.example',
  'README.md',
  'package.json',
  'apps/web/package.json',
  'apps/api/package.json',
  'packages/shared/package.json',
  'packages/templates/package.json',
  'docs/architecture.md',
  'docs/github-publication-plan.md',
  'docs/deployment/ec2-nginx.md'
];

const missing = required.filter((path) => !existsSync(join(root, path)));
if (missing.length) {
  console.error(`Missing required files:\n${missing.map((p) => `- ${p}`).join('\n')}`);
  process.exit(1);
}

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const expectedWorkspaces = ['apps/*', 'packages/*'];
for (const workspace of expectedWorkspaces) {
  if (!pkg.workspaces?.includes(workspace)) {
    console.error(`Missing workspace: ${workspace}`);
    process.exit(1);
  }
}

const envExample = readFileSync(join(root, '.env.example'), 'utf8');
for (const key of ['DATABASE_URL', 'RAZORPAY_KEY_ID', 'AI_PROVIDER', 'PDF_PRICE_INR']) {
  if (!envExample.includes(`${key}=`)) {
    console.error(`Missing env example key: ${key}`);
    process.exit(1);
  }
}

console.log('Repository bootstrap verification passed.');
