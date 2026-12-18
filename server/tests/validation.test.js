// Runs WITHOUT MongoDB: checks only the requests rejected before reaching the database.
import assert from 'node:assert/strict';
import app from '../app.js';

const server = app.listen(0);
const base = `http://127.0.0.1:${server.address().port}`;
const call = (path, method = 'GET', body, raw) =>
  fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, body: raw ?? (body ? JSON.stringify(body) : undefined) });

const cases = [
  ['health check', () => call('/api/health'), 200],
  ['unknown route -> 404', () => call('/api/nope'), 404],
  ['POST without title -> 400', () => call('/api/issues', 'POST', { description: 'x' }), 400],
  ['POST short title -> 400', () => call('/api/issues', 'POST', { title: 'ab' }), 400],
  ['POST bad priority -> 400', () => call('/api/issues', 'POST', { title: 'Valid title', priority: 'Urgent' }), 400],
  ['POST bad status -> 400', () => call('/api/issues', 'POST', { title: 'Valid title', status: 'Closed' }), 400],
  ['POST malformed JSON -> 400', () => call('/api/issues', 'POST', null, '{bad json'), 400],
  ['GET invalid id -> 400', () => call('/api/issues/123'), 400],
  ['PUT invalid id -> 400', () => call('/api/issues/123', 'PUT', { title: 'Valid title' }), 400],
  ['DELETE invalid id -> 400', () => call('/api/issues/123', 'DELETE'), 400],
];

let failed = 0;
for (const [name, run, expected] of cases) {
  const res = await run();
  try { assert.equal(res.status, expected); console.log('PASS', name); }
  catch { failed++; console.log('FAIL', name, '- got', res.status); }
}
server.close();
process.exit(failed ? 1 : 0);
