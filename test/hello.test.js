import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

import { createServer } from '../src/app.js';

/**
 * Start the server built by createServer() on a port the kernel assigns and
 * return its base URL. Port 0 rather than 3000 keeps the suite runnable beside a
 * server the reader already started, and beside anything else on the machine,
 * without a port being guessed or colliding.
 */
async function startServer(t) {
  const server = createServer();
  server.listen(0);
  await once(server, 'listening');

  // close() stops the listener and drops the idle sockets the fetch client
  // pools; closeAllConnections() is the guard for a connection the client opened
  // without sending a request, which close() and closeIdleConnections() leave
  // alone and which would otherwise hold the test runner open.
  t.after(async () => {
    server.close();
    server.closeAllConnections();
    await once(server, 'close');
  });

  return `http://127.0.0.1:${server.address().port}`;
}

test('GET /hello returns Hello world', async (t) => {
  const baseUrl = await startServer(t);

  const response = await fetch(`${baseUrl}/hello`);

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /^text\/plain/);

  // Compared raw, never trimmed: a trailing newline would still satisfy a
  // trimmed comparison, and the body the endpoint promises is these 11 bytes.
  const body = await response.text();
  assert.equal(body, 'Hello world');
  assert.equal(Buffer.byteLength(body), 11);
});

test('an unknown path returns 404 Not Found', async (t) => {
  const baseUrl = await startServer(t);

  // /missing rather than /goodbye: the README's exercise adds a GET /goodbye
  // route, so a suite that asserted on /goodbye would break for the reader who
  // completed it.
  const response = await fetch(`${baseUrl}/missing`);

  assert.equal(response.status, 404);
  assert.equal(await response.text(), 'Not Found');
});
