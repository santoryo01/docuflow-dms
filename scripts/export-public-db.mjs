import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(root, 'database', 'docuflow.db');
const outputDirectory = path.join(root, 'public', 'database');
const outputDatabasePath = path.join(outputDirectory, 'docuflow.db');
const outputSqlPath = path.join(outputDirectory, 'docuflow.sql');

if (!fs.existsSync(sourcePath)) {
  throw new Error(`Database not found: ${sourcePath}. Run npm run db:init first.`);
}

fs.mkdirSync(outputDirectory, { recursive: true });
fs.copyFileSync(sourcePath, outputDatabasePath);

const db = new DatabaseSync(outputDatabasePath, { readOnly: true });
const tables = ['users', 'categories', 'documents', 'approvals', 'versions', 'activities', 'settings', 'sessions'];
const quote = (value) => {
  if (value === null) return 'NULL';
  if (typeof value === 'number') return String(value);
  return `'${String(value).replaceAll("'", "''")}'`;
};

let dump = 'PRAGMA foreign_keys = ON;\n\n';
dump += fs.readFileSync(path.join(root, 'database', 'schema.sql'), 'utf8').trim() + '\n';

for (const table of tables) {
  const rows = db.prepare(`SELECT * FROM ${table}`).all();
  if (!rows.length) continue;

  const columns = Object.keys(rows[0]);
  for (const row of rows) {
    const values = columns.map((column) => quote(row[column])).join(', ');
    dump += `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${values});\n`;
  }
}

const foreignKeys = db.prepare('PRAGMA foreign_key_check').all();
if (foreignKeys.length) throw new Error(`Foreign key violations: ${JSON.stringify(foreignKeys)}`);

fs.writeFileSync(outputSqlPath, dump, 'utf8');

const verificationPath = path.join(outputDirectory, '.docuflow-verification.db');
if (fs.existsSync(verificationPath)) fs.rmSync(verificationPath);
const verificationDb = new DatabaseSync(verificationPath);
verificationDb.exec(dump);
const verificationForeignKeys = verificationDb.prepare('PRAGMA foreign_key_check').all();
if (verificationForeignKeys.length) {
  verificationDb.close();
  fs.rmSync(verificationPath);
  throw new Error(`SQL dump foreign key violations: ${JSON.stringify(verificationForeignKeys)}`);
}
verificationDb.close();
fs.rmSync(verificationPath);

for (const table of tables) {
  const result = db.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get();
  console.log(`${table}: ${result.count}`);
}
db.close();
console.log(`Exported public SQLite database: ${outputDatabasePath}`);
console.log(`Exported public SQL dump: ${outputSqlPath}`);
