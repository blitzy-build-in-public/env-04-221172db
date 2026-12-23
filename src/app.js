import http from 'node:http';

const GREETING = 'Hello world';

// Content-Length must be the byte count, not the character count: the two
// differ for any non-ASCII text, and a length that disagrees with the bytes
// sent truncates the body or leaves the client waiting for the rest of it.
function sendText(res, statusCode, body) {
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  }).end(body);
}

function handleRequest(req, res) {
  // The path is taken by splitting the request target at '?', not by parsing it
  // as a URL: a base built from the Host header would turn a client-supplied
  // value into a throw path, and ending the path where the query begins is what
  // makes the query string ignored by construction.
  const [path] = req.url.split('?');

  // The comparison is exact: '/hello' is matched case-sensitively and with no
  // trailing slash, so '/', '/hello/' and '/Hello' all take the 404 branch.
  if (req.method === 'GET' && path === '/hello') {
    sendText(res, 200, GREETING);
  } else {
    sendText(res, 404, 'Not Found');
  }
}

/**
 * Build an http.Server with the handler attached and return it unlistened —
 * the caller owns binding it to a port.
 */
export function createServer() {
  return http.createServer(handleRequest);
}
