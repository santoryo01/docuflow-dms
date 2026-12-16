import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const databaseDirectory = path.join(root, 'database');
const databasePath = path.join(databaseDirectory, 'docuflow.db');

fs.mkdirSync(databaseDirectory, { recursive: true });
if (fs.existsSync(databasePath)) fs.rmSync(databasePath);

const db = new DatabaseSync(databasePath);
db.exec(fs.readFileSync(path.join(databaseDirectory, 'schema.sql'), 'utf8'));

db.exec('BEGIN');
db.prepare(`INSERT INTO settings (key, value) VALUES (?, ?)`).run('emailNotifications', 'true');
db.prepare(`INSERT INTO settings (key, value) VALUES (?, ?)`).run('approvalReminders', 'true');
db.prepare(`INSERT INTO settings (key, value) VALUES (?, ?)`).run('compactTables', 'false');
db.prepare(`INSERT INTO settings (key, value) VALUES (?, ?)`).run('dateFormat', 'MMM D, YYYY');
db.exec('COMMIT');
db.close();

console.log(`Created clean SQLite database: ${databasePath}`);
