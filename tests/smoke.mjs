import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(`${root}/index.html`, 'utf8');
const app = fs.readFileSync(`${root}/js/app.js`, 'utf8');
const storage = fs.readFileSync(`${root}/js/storage.js`, 'utf8');
const css = fs.readFileSync(`${root}/css/style.css`, 'utf8');
const routes = JSON.parse(fs.readFileSync(`${root}/manus-routes.json`, 'utf8'));

for (const file of ['js/storage.js', 'js/auth.js', 'js/app.js']) {
  execFileSync('node', ['--check', `${root}/${file}`], { stdio: 'pipe' });
}

for (const required of ['js/storage.js', 'js/auth.js', 'js/app.js', 'css/style.css']) {
  assert.match(html, new RegExp(required.replace('.', '\\.')), `${required} should be linked by index.html`);
}
assert.equal(routes.routes.length, 10, 'all module routes should be listed');
assert.doesNotMatch(storage, /const (?:document|category|user|approval|version|activity)Seed\s*=/, 'seed collections should not exist');
assert.match(storage, /write\(KEYS\.documents, \[\]\)/, 'documents should initialize empty');
assert.match(storage, /write\(KEYS\.users, \[\]\)/, 'users should initialize empty');
assert.match(app, /function toggleTheme/, 'night mode control should be implemented');
assert.match(css, /\[data-theme="dark"\] \.theme-toggle-active/, 'night mode button should have a visible dark-theme state');
assert.match(css, /\[data-theme="dark"\] \.search-control/, 'document search controls should have dark-theme styling');
assert.match(app, /function handleApproval/, 'approval state transitions should be implemented');
assert.match(app, /function bindUploadHandlers/, 'dynamic upload controls should be wired');
assert.match(app, /data-action="browse-files"/, 'upload drop zone should expose a file-picker button');
assert.match(app, /action === 'browse-files'.*upload-file.*click/, 'browse button should open the file picker');
assert.match(app, /data-action="restore-version"/, 'version restoration should be exposed');
assert.match(app, /closest\('\.nav-item\[data-view\]'\)/, 'sidebar navigation buttons should respond to clicks');
assert.match(storage, /getRequests\(\)/, 'document requests should persist in LocalStorage');
assert.match(app, /fulfill-request/, 'admins should be able to fulfill new-file requests');
assert.match(app, /requestedForId/, 'fulfilled documents should be available to their requester');
assert.match(app, /data-form="request"/, 'users should be able to submit document requests');
assert.match(app, /export-request/, 'admins should be able to prepare requested exports');
assert.match(app, /data-form="export-documents"/, 'admins should export selected requested documents');
assert.match(app, /sharedWithIds/, 'exported documents should be shared with the requester');
assert.match(app, /docuflow-export-/, 'requested exports should produce a downloadable CSV manifest');
console.log('DocuFlow smoke tests passed.');
