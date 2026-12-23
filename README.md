# Hello endpoint tutorial

One endpoint, one Node.js process, no dependencies: an HTTP server that answers `GET /hello`.

## What you are building

A Node.js service that listens on a port and answers HTTP requests. It exposes exactly one route,
`GET /hello`, returning the text `Hello world`; every other request gets a `404`. That single request
is the whole product, so its contract is the whole specification:

| Request | Status | `Content-Type` | `Content-Length` | Body |
|---------|--------|----------------|------------------|------|
| `GET /hello` | `200 OK` | `text/plain; charset=utf-8` | `11` | `Hello world` |
| `GET /hello?anything` | `200 OK` | `text/plain; charset=utf-8` | `11` | `Hello world` |
| any other path, or any method other than `GET` | `404 Not Found` | `text/plain; charset=utf-8` | `9` | `Not Found` |

The body is exactly 11 bytes — `H e l l o space w o r l d` — with no trailing newline and no quotes.

## Before you start

| You need | Why |
|----------|-----|
| Node.js 22.0.0 or newer | Runs the server and the tests. `node --version` prints what you have. |
| npm | Ships with Node.js and runs the two scripts below. `npm --version` prints it. |
| An HTTP client | `curl` (standard on macOS and Linux, `curl.exe` on Windows 10+) or Node.js's `fetch`. |

There is nothing to install: the project declares no dependencies, so `npm install` is not a step —
run it from habit and it reports `up to date` without fetching anything, writing a `package-lock.json`
that records the empty dependency set.

## Run it

Step 1 — confirm the runtime. `node --version` prints `v22.0.0` or higher, for example `v22.24.0`;
anything lower means install a current Node.js first.

Step 2 — start the server, in your first terminal. It stays in the foreground until you stop it:

```console
$ npm start

> hello-endpoint-tutorial@1.0.0 start
> node src/server.js

Listening on http://localhost:3000
```

Step 3 — call the endpoint, in a second terminal:

```console
$ curl -i http://localhost:3000/hello
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
Content-Length: 11
Date: <current date and time>
Connection: keep-alive
Keep-Alive: timeout=5

Hello world
```

The status line, the two project headers and the body are the contract. `Date`, `Connection` and
`Keep-Alive` are Node.js defaults, and `Date` changes with every request. Without `curl`, run
`node -e "fetch('http://localhost:3000/hello').then((r) => r.text()).then(console.log)"`.

Step 4 — prove the body is exactly 11 bytes. `curl -s http://localhost:3000/hello | wc -c` prints
`11`; `12` would mean a trailing newline crept in, `13` would mean quotes around the greeting.

Step 5 — call a path that is not registered:

```console
$ curl -i http://localhost:3000/missing
HTTP/1.1 404 Not Found
Content-Type: text/plain; charset=utf-8
Content-Length: 9
Date: <current date and time>
Connection: keep-alive
Keep-Alive: timeout=5

Not Found
```

Step 6 — stop the server, in your first terminal, with `Ctrl+C`; the prompt returns and the port is
free again.

## Test it

Step 7 — run the tests:

```console
$ npm test

> hello-endpoint-tutorial@1.0.0 test
> node --test

✔ GET /hello returns Hello world (16.72874ms)
✔ an unknown path returns 404 Not Found (4.8772ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
```

Elapsed times vary, and a few more counters follow. Where standard output is not a terminal, the same
run prints TAP, whose summary reads `# pass 2` and `# fail 0`. The suite binds port `0` rather than a
fixed port because `0` asks the operating system for a free one, so the tests run beside the server
you left running in step 2, or anything else on the machine, instead of failing on a taken port.

## How it works

`src/server.js` is the process entry point that `npm start` runs: it turns `PORT` into a number
against `DEFAULT_PORT`, builds a server with `createServer()` and listens, printing
`Listening on http://localhost:<port>` from the port it actually bound. A bind failure is reported by
`server.on('error')` as one line naming the port and the error code, with a non-zero exit code and no
stack trace.

`src/app.js` is the server itself: `createServer()` attaches `handleRequest` and returns the server
unlistened, so the test can bind the same handler to a port of its own. The handler takes the path by
splitting the request target at `?` and makes one comparison — `req.method === 'GET'` and
`path === '/hello'` select `sendText(res, 200, GREETING)`, everything else selects
`sendText(res, 404, 'Not Found')` — and reads nothing else from the request.

`sendText()` writes the status, its two headers and the body in one call chain. `Content-Length` is
`Buffer.byteLength(body)`, the byte count rather than `body.length`, so the header always matches the
bytes on the wire and a client stops at exactly 11.

## Change the port

Step 8 — start it on a different port. `PORT=8080 npm start` prints
`Listening on http://localhost:8080`, and `curl -i http://localhost:8080/hello` returns the same
response as step 3. `src/server.js` reads `Number(process.env.PORT || DEFAULT_PORT)`, so an empty
`PORT=` falls back to the default; to change the default itself, edit `DEFAULT_PORT` at the top of
that file, the only place `3000` appears. A taken port prints one line and exits non-zero:
`EADDRINUSE: port 3000 is already in use. Set PORT to a different port: PORT=8080 npm start.`

## Try it yourself: add an endpoint

Add a second route, `GET /goodbye`, returning `Goodbye world`. Two places in `src/app.js` change: a
constant beside `GREETING`, and a comparison in `handleRequest()`.

```js
const FAREWELL = 'Goodbye world';

// in handleRequest(), in place of the current if/else:
if (req.method === 'GET' && path === '/goodbye') {
  sendText(res, 200, FAREWELL);
} else if (req.method === 'GET' && path === '/hello') {
  sendText(res, 200, GREETING);
} else {
  sendText(res, 404, 'Not Found');
}
```

Restart with `Ctrl+C` and `npm start`, and `curl -i http://localhost:3000/goodbye` answers `200 OK`
with `Content-Length: 13`. The suite still passes, because its unregistered path is `/missing`, not
`/goodbye`: it asserts a path this exercise cannot create.

## Project layout

```text
/
├── package.json       Manifest: ES modules, Node.js >=22.0.0, the start and test scripts, no dependencies
├── .gitignore         Ignores node_modules/, so an install artefact is never committed
├── README.md          This tutorial
├── src/
│   ├── app.js         createServer(): the GET /hello route, the 404 branch, the response headers
│   └── server.js      Process entry point: DEFAULT_PORT, the PORT override, listen, the startup line
└── test/
    └── hello.test.js  GET /hello → 200 "Hello world"; GET /missing → 404 "Not Found"
```
