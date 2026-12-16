import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const databasePath = path.join(root, 'database', 'docuflow.db');
if (!fs.existsSync(databasePath)) {
  throw new Error(`Database not found: ${databasePath}. Run npm run db:init first.`);
}

const db = new DatabaseSync(databasePath, { readOnly: true });
const tables = ['users', 'categories', 'documents', 'approvals', 'versions', 'activities', 'settings', 'sessions'];
for (const table of tables) {
  const result = db.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get();
  console.log(`${table}: ${result.count}`);
}
const foreignKeys = db.prepare('PRAGMA foreign_key_check').all();
if (foreignKeys.length) throw new Error(`Foreign key violations: ${JSON.stringify(foreignKeys)}`);
db.close();
console.log('SQLite database check passed.');
