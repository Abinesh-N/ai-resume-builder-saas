import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const schemaPath = join(process.cwd(), 'database', 'schema.sql');
console.log(readFileSync(schemaPath, 'utf8'));
console.log('Apply this SQL to PostgreSQL/RDS with your migration runner.');
