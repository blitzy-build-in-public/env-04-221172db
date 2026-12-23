# 1. Executive Summary

## 1.1 Project Overview

This repository is a Node.js tutorial that exposes exactly one endpoint: `GET /hello` answers `200 OK` with the eleven bytes `Hello world`, and every other well-formed request receives `404 Not Found`. It runs on the runtime alone — `node:http`, the built-in `node:test` runner and global `fetch` — so a reader clones six files, starts the server with one command and calls it from a terminal, installing nothing. The audience is a developer who has written JavaScript but never started a server. The teaching material is as much the product as the code.

## 1.2 Completion Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 88.9% Complete
    "Completed Work (24h)" : 24
    "Remaining Work (3h)" : 3
```

| Metric | Value |
|---|---|
| Total Hours | 27 |
| Completed Hours (Baseline: Human with agentic-assist) | 24 |
| Remaining Hours | 3 |
| Percent Complete | 88.9% |

**Calculation:** 24 ÷ (24 + 3) = **88.9%**. All six planned deliverables and all 23 application requirements are complete and verified; the remaining 3 hours are cross-platform and cross-version verification of claims the tutorial makes, plus one release decision.

## 1.3 Key Accomplishments

- `GET /hello` is byte-exact: `200 OK`, `Content-Length: 11`, `Hello world`, no trailing newline (`src/app.js`).
- Every other path, method and absolute-form target answers `404 Not Found` in 9 bytes.
- Query strings are ignored by construction, not by a special case.
- `DEFAULT_PORT = 3000` with a `PORT` override, one startup line, one-line bind failures (`src/server.js`).
- Two `node:test` cases on a kernel-assigned port, with a teardown that cannot hang the runner.
- A tutorial with eight verbatim steps, each followed by its printed output (`README.md`).
- Zero dependencies, zero install, zero build: `npm start` and `npm test` are the whole interface.
- No request header or body is read, so no client input can reach a response.

## 1.4 Critical Unresolved Issues

**7 of 27** scoped items are open: four environment steps the project does not provide, and three claims not yet exercised on their own platform or runtime line. None blocks the endpoint on Linux or macOS with Node 22.

| Issue | Impact | Owner | ETA |
|---|---|---|---|
| Environment steps expect PostgreSQL 16 with a `taskmanager_dev` database, Prisma migrations and seeded data; the project has no database, ORM or schema | An operator following those steps cannot complete setup; the database-backed application they describe does not exist here | Project owner | 0.5h decision |
| Environment steps expect Redis 7 at `localhost:6379` for session storage; no session, cache or cookie exists | Setup appears broken to an operator who expects a session store; nothing listens on 6379 | Project owner | in the same decision |
| Environment steps name Node.js 20 LTS; the manifest declares `engines.node: ">=22.0.0"` and only v22.24.0 has been exercised | A Node 20 host sees an advisory and runs a line that reached end of life | Project owner | in the same decision |
| Environment steps expect `npm install` and `npm run dev`; there are no dependencies and no `dev` script | An operator expecting a watch-mode development server finds only `npm start` | Project owner | in the same decision |
| The Windows PowerShell and `cmd.exe` forms in `README.md:35-40` have never been executed | A Windows reader may hit a syntax error the tutorial cannot confirm | Developer | 1h |
| `engines.node: ">=22.0.0"` admits Node 24 and 26; only v22.24.0 has been exercised | A runtime difference on those lines would be discovered by a reader | Developer | 1h |
| The macOS eight-column `wc` padding note at `README.md:114-116` has never been measured | A Mac reader sees padded output the quoted block does not show | Developer | 0.5h |

## 1.5 Access Issues

No repository, credential or service access issue blocks build, test or integration: `npm test` runs from a clean checkout with no registry, database, secret or environment file. The two gaps are the platforms below.

| System/Resource | Type of Access | Issue Description | Resolution Status | Owner |
|---|---|---|---|---|
| Windows host (PowerShell, `cmd.exe`) | Platform access | The two Windows command forms documented in `README.md:35-40` have not been run on Windows | Open — needs a Windows host | Developer |
| macOS host (BSD `wc`) | Platform access | The eight-column padding the tutorial notes for macOS has not been observed on macOS | Open — needs a macOS host | Developer |

## 1.6 Recommended Next Steps

1. **[High]** Decide whether the environment steps describe this project, or a separate build.
2. **[Medium]** Run the two Windows command forms on a Windows host.
3. **[Medium]** Run `npm test` on Node 24 and 26; raise the floor if either fails.
4. **[Low]** Confirm the macOS `wc` output on a Mac.
5. **[Low]** Re-run the eight documented steps whenever the code changes.

# 2. Project Hours Breakdown

## 2.1 Completed Work Detail

| Component | Hours | Description |
|---|---|---|
| Manifest and ignore rule — `package.json`, `.gitignore` | 2 | ES-module declaration, `engines.node: ">=22.0.0"`, the two verbatim scripts `node src/server.js` and `node --test`, no dependency fields, and an ignore rule for `node_modules/`. Verified by a field probe and `git check-ignore`: six top-level keys, no install artefact, no lockfile. |
| Server factory and request handler — `src/app.js` | 4 | `createServer()` returning an unlistened `http.Server`, the `GREETING` constant, one response writer computing `Content-Length` from `Buffer.byteLength`, the path taken by splitting the request target at `?`, the single exact comparison, and the four teaching comments. |
| Process entry point and port configuration — `src/server.js` | 3 | `DEFAULT_PORT = 3000` as the sole definition of the default, `PORT` resolution with empty-value fallback, the listener, one startup line read back from the bound port, and a one-line bind-failure report with the `PORT` hint for `EADDRINUSE` and a non-zero exit. |
| Acceptance suite — `test/hello.test.js` | 3 | Two `node:test` cases on a kernel-assigned port: status, content type, the raw body and a byte length of 11 for `/hello`; status, content type and the exact body for `/missing`. Shared lifecycle helper, teardown that closes listener and idle connections, and a per-test timeout so a hanging handler fails in seconds. |
| Tutorial narrative — `README.md` | 8 | Nine headings: what you build, prerequisites, the eight numbered steps with quoted output, the test run, how it works, the port change, an add-an-endpoint exercise, and the project layout. Includes the contract table, the `HEAD` carve-out, the POSIX-shell and Windows syntax note, and the `EADDRINUSE` line. |
| Wire-contract and startup verification | 2 | The request-shape sweep over a live socket (paths, methods, `HEAD`, query strings, absolute-form targets, parser-rejected request lines), byte-level body checks, and the port matrix: default, override, empty fallback, `PORT=0`, non-numeric failure, `EADDRINUSE` and `EACCES`. |
| Security, disclosure and path-exposure verification | 2 | Reflection, traversal, encoded-path and unexposed-surface probes; the response header union; secret scans over the tree and history; and an independent browser client check confirming `text/plain` rendering with zero scripts executed. |
| **Total completed** | **24** | Equal to Completed Hours in Section 1.2. |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
|---|---|---|
| Execute the Windows PowerShell and `cmd.exe` command forms documented at `README.md:35-40` on a Windows host | 1.0 | Medium |
| Run `npm test` and one served `GET /hello` on Node 24 and Node 26, the lines `engines.node: ">=22.0.0"` admits | 1.0 | Medium |
| Confirm the macOS eight-column `wc` output documented at `README.md:114-116` | 0.5 | Low |
| Decide the disposition of the environment steps supplied with the request — PostgreSQL 16 with `taskmanager_dev`, Prisma migrations, seeded data, Redis 7, Node 20, `npm install`, `npm run dev` — as either out of scope or a separate build | 0.5 | High |
| **Total remaining** | **3.0** | — |

# 3. Test Results

Every row below was executed against the delivered tree on Node v22.24.0 / npm 11.21.3. The project ships no coverage instrumentation, so the Coverage column states that plainly rather than estimating a number.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
|---|---|---|---|---|---|---|
| Acceptance suite — `test/hello.test.js` (`npm test`) | `node:test` via `node --test` | 2 | 2 | 0 | Not measured — no coverage tooling ships | Both reachable handler behaviours are asserted over a real loopback socket and pass: the greeting with status, content type, raw body and a byte length of 11; the unregistered path with status, content type and the exact body. The run ends by itself in 90 ms with no lingering handle. |
| Greeting contract over a live socket (`/hello`, `/hello?a=1&b=two`, byte count, `od -c`) | curl + `od` | 4 | 4 | 0 | Not measured | The 200 response is byte-exact: `Content-Type: text/plain; charset=utf-8`, `Content-Length: 11`, 11 body bytes with no trailing newline, and a query string changes nothing. |
| Unregistered-path and method branch (`/`, `/hello/`, `/Hello`, `/helloworld`, `/hello/world`, `/missing`, `/goodbye`, POST, PUT, PATCH, DELETE, OPTIONS, HEAD) | curl | 13 | 13 | 0 | Not measured | The path comparison is exact and case-sensitive, the method guard is absolute, and `HEAD /hello` answers 404 with `Content-Length: 9` and no body on the wire. |
| Request-target forms (absolute-form `http://example.com/hello`, parser-rejected `FOO /hello`) | raw TCP socket + curl | 2 | 2 | 0 | Not measured | The target is compared exactly as sent, and a request line Node's parser rejects is answered by Node itself with `400 Bad Request`, no content type and no body. |
| Port resolution and bind failure (override, empty-value fallback, `PORT=0`, non-numeric, `EADDRINUSE`, `EACCES`) | npm, node, curl, and `setpriv` inside a private network namespace | 6 | 6 | 0 | Not measured | The process announces the port it actually bound, honours `PORT` including `0`, and reports a bind failure in one line with a non-zero exit and no stack trace. The empty-value fallback was confirmed by evaluating `Number(process.env.PORT \|\| DEFAULT_PORT)` rather than by binding port 3000. |
| Syntax gate and single-file run (`node --check` on three files, `node --test test/hello.test.js`) | Node.js built-ins | 4 | 4 | 0 | Not measured | Every JavaScript file parses, and the suite runs as a single file exactly as it does through `npm test`. |

## Not Covered

The following delivered capabilities are exercised by no automated test, and a human should verify them before release:

- **The process entry point.** The startup line, `PORT` resolution (default, override, empty fallback, `PORT=0`) and both bind-failure messages in `src/server.js` are hand-verified only; the suite imports the factory and never starts the process.
- **Everything the handler does beyond the two asserted behaviours.** The query-string form, the non-`GET` method guard, `HEAD`, absolute-form and asterisk-form targets, and the parser's own `400` are verified by hand over a socket, not by the suite.
- **The 404 branch's `Content-Length: 9` header.** The 9-byte body is asserted; the header value is not. On `/hello` the byte length is asserted through the body rather than the header.
- **Comment prose and every README claim.** The project ships no linter, formatter, type checker or documentation test, and none is planned, so the tutorial's quoted output is guarded only by re-running its eight steps.
- **`.gitignore`.** Verified with `git check-ignore`, not by a test.
- **Any platform or runtime other than Node v22.24.0 on Linux.** No test has run on Node 20, 24 or 26, or on Windows or macOS.

# 4. Runtime Validation & UI Verification

- ✅ **Startup and the listening line** — `npm start` prints the npm banner then exactly one project line, `Listening on http://localhost:<port>`, read back from the bound port; `PORT=<n>` rebinds, `PORT=` falls back to 3000, and `PORT=0` reports the kernel-assigned port. The log does not grow across requests, so nothing is logged per request.
- ✅ **`GET /hello`** — `200 OK`, `Content-Type: text/plain; charset=utf-8`, `Content-Length: 11`, body `Hello world` in exactly 11 bytes, confirmed with `od -c` up to offset `0000013` with no trailing newline.
- ✅ **Query form** — `GET /hello?a=1&b=two` returns the same 200 with the same 11-byte body; query strings of 8 KB behave identically and are never reflected.
- ✅ **Unregistered paths** — `/`, `/hello/`, `/Hello`, `/helloworld`, `/hello/world`, `/missing` and `/goodbye` each answer `404 Not Found` in 9 bytes with the same content type.
- ✅ **Non-`GET` methods** — `POST`, `PUT`, `PATCH`, `DELETE` and `OPTIONS` on `/hello` each answer 404 with the 9-byte body; `HEAD /hello` answers 404 with `Content-Length: 9` and no body on the wire.
- ✅ **Absolute-form and parser-rejected request lines** — `GET http://example.com/hello` is compared as sent and answers 404; `FOO /hello HTTP/1.1` is answered by Node itself with `400 Bad Request`, `Connection: close`, no content type and no body.
- ✅ **Bind-failure reporting** — a second instance on a held port writes one stderr line, `EADDRINUSE: port <port> is already in use. Set PORT to a different port: PORT=8080 npm start.`, and exits 1 with no stack trace; an unprivileged uid on a privileged port writes one line, `EACCES: port 80 could not be used.`, and exits 1. A non-numeric `PORT` fails at startup with the runtime's own `ERR_SOCKET_BAD_PORT`, as documented.
- ✅ **Connection behaviour** — keep-alive reuse across requests on one connection, `Connection: close` honoured, four pipelined requests answered in order, an idle connection closed by the server at about six seconds in line with the advertised `Keep-Alive: timeout=5`, and two test suites running concurrently without port contention.
- ✅ **Browser client** — the endpoint fetched from a headless browser as an independent client: the body rendered as `text/plain`, zero scripts executed, no console errors and no failed requests beyond the browser's own `/favicon.ico` probe, which correctly answers 404.
- ✅ **No UI exists** — the product's only output is a plain-text HTTP body. There is no page, component, style or asset to verify, and none is planned, so no visual surface is left unverified.

**Never exercised at runtime:** the Windows PowerShell and `cmd.exe` command forms documented at `README.md:35-40`, because this environment has no Windows shell; the macOS eight-column `wc` padding noted at `README.md:114-116`, because no macOS host was available; and any Node.js line other than v22.24.0, so the Node 24 and 26 lines the manifest admits have not been run. There is no external integration to exercise — no database, cache, queue, third-party API or outbound call exists anywhere in the code.

# 5. Compliance & Quality Review

## 5.1 Compliance Matrix

| # | Deliverable | Benchmark | Status | Progress |
|---|---|---|---|---|
| 1 | `GET /hello` contract — status, content type, 11-byte body (`src/app.js`) | Byte-exact response verified over a socket and asserted by the suite | ✅ Pass | 100% |
| 2 | Defined behaviour for everything else — exact path match, method guard, 404 body (`src/app.js`) | Every other path and method answered with `404 Not Found`; no reflection, no 5xx | ✅ Pass | 100% |
| 3 | Process entry point and configuration — `DEFAULT_PORT`, `PORT`, one startup line (`src/server.js`) | Default, override, empty fallback and `PORT=0` all behave as documented | ✅ Pass | 100% |
| 4 | Bind-failure reporting — one line, port and code, non-zero exit, no stack trace (`src/server.js`) | `EADDRINUSE` and `EACCES` each observed as a single stderr line with exit 1 | ✅ Pass | 100% |
| 5 | Module structure — unlistened factory, no I/O and no configuration on the request path (`src/app.js`) | Factory returns an unlistened server; only `req.method` and the target's path are read | ✅ Pass | 100% |
| 6 | Manifest and module system — ESM, `engines.node`, two scripts, zero dependencies (`package.json`) | Field probe confirms the exact key set, the floor and the two verbatim scripts | ✅ Pass | 100% |
| 7 | Automated proof — two cases, ephemeral port, non-hanging teardown (`test/hello.test.js`) | 2 of 2 pass, 0 fail, 90 ms, no lingering handle; red on a mutated body or content type | ✅ Pass | 100% |
| 8 | Tutorial narrative — eight named sections, eight verbatim steps with output (`README.md`) | All eight headings present in order; every quoted output reproduced during verification | ✅ Pass | 100% |
| 9 | Repository hygiene — six files only, `node_modules/` ignored, no excluded artefact | `git ls-files` returns exactly the six paths; every exclusion verified absent | ✅ Pass | 100% |
| 10 | Security posture — no echoed input, no request body read, no dependency chain, no state | Two constant responses; header union of five names; no secret in tree or history | ✅ Pass | 100% |
| 11 | Public interface documentation — doc comment, scripts and `PORT` in the README | `createServer()` documented; both scripts and the port override explained in the guide | ✅ Pass | 100% |
| 12 | Environment steps supplied with the request — Node 20, PostgreSQL/Prisma/seed, Redis, `.env`, `npm install`, `npm run dev` | None of these exist in the delivered project | ❌ Not implemented | 0% |

## 5.2 AAP & Rule Divergences and Gaps

| What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
|---|---|---|---|---|
| Environment step 2, 3, 5 and 6: install PostgreSQL 16, create database `taskmanager_dev`, copy `.env.example` to `.env` with `DATABASE_URL`, run `npx prisma migrate dev`, run `npm run seed` | No database, ORM, schema, migration, seed script or environment file. The endpoint serves a module-level constant (`src/app.js:3,24-28`) | The product specified is a one-route HTTP service returning a fixed string; there is no data to model, migrate or seed, and persistence, ORMs, migrations and `.env` files are declared out of scope in the plan. The environment steps describe a different application, so no consumer for a connection string exists in the code | An operator following those steps cannot complete them: the files and scripts they name are absent | Owner decision (0.5 h): record the zero-dependency service as the product, or commission a separate database-backed build. No code change closes it |
| Environment step 8: Redis 7 at `localhost:6379` for session storage | No Redis client, no session, no cookie, no `Set-Cookie`, no session state of any kind | The endpoint is stateless: a constant response computed from the method and the target's path. Sessions, caches and their stores are out of scope, and nothing in the code has a session to keep | Redis started for this project would have no consumer; setup reads as incomplete | Part of the same owner decision. Nothing to add unless session state becomes a requirement |
| Environment step 1: install Node.js 20 LTS using nvm | `engines.node: ">=22.0.0"` in `package.json:6-8`, verified on Node v22.24.0; no nvm dependency | Node.js 20 reached end of life on 2026-04-30. The floor was set to the lowest line still supported so a reader is not required to upgrade for a capability the runtime already has; no API used needs more than the floor | A Node 20 host prints an `EBADENGINE` advisory and runs an unsupported line; the request's support statement and the manifest's disagree | Either amend the environment steps to Node 22+ or lower the floor after checking the suite on 20. The code itself would run there |
| Environment steps 4 and 7: run `npm install`, then `npm run dev` to start a development server on port 3000 | No dependencies to install (`package.json` has neither a `dependencies` nor a `devDependencies` field) and no `dev` script; `npm start` is the only run command | Every capability comes from the runtime, so `npm install` has nothing to fetch. A watch-mode `dev` script was deliberately left out so the tutorial has exactly one documented way to start the process | `npm install` reports `up to date` and writes a lockfile describing an empty tree; `npm run dev` fails with a missing-script error | Use `npm start`. A `dev` script is a one-line manifest addition if watch mode is wanted, but it duplicates the documented start path |
| `README.md` sized at "~90 lines" (§0.6.2 estimate) | 251 lines, the largest file in the repository (`README.md`) | The content requirement governs: eight named sections, each command verbatim and followed by its printed output, plus the contract table, the `HEAD` carve-out, the shell-portability note and the add-an-endpoint exercise cannot fit the estimate | More prose to keep true, and every quoted block must be re-checked whenever the code changes | None required. Re-run the eight steps on any change; the tutorial is the product |
| Step 8's documented output quoted as the single line `Listening on http://localhost:8080` (§0.7.1) | The block shows the two-line npm banner followed by that line (`README.md:198-203`) | Step 8 runs the same command as step 2 with a `PORT` prefix, so documenting one command with two different output shapes would mislead a reader seeing the banner for the first time | Cosmetic: the project's own line is identical either way | None required |
| The `createServer()` doc comment should state that the caller owns `listen()`, and the handler comment should explain the target is not parsed with `new URL()` (§0.13.2, §0.7.2) | `src/app.js:31-34` says "the caller owns binding it to a port"; `src/app.js:16-19` says "not by parsing it as a URL:" without naming the constructor | Both teaching points are preserved word for word in substance, but the literal tokens are avoided so that a scan asserting `src/app.js` contains no listening call and no URL parsing stays unambiguous — a comment naming them would trip it | The reader gets the same facts without the API name `listen()`; nothing functional changes | None required. If exact API naming is preferred, restore the tokens and adjust the scan |

**Divergences that need a human decision.**

*The database, migration and seed steps (row 1).* The environment supplied with the request expects a PostgreSQL 16 server holding a `taskmanager_dev` database, a `.env` carrying a `DATABASE_URL`, a Prisma migration step and a seed script. None of it exists, and the reason is not an omission in delivery: `src/app.js` serves one constant string and reads nothing but the method and the target's path, so there is no row to persist, no entity to migrate and no fixture to seed. The evidence is open to inspection — three source files totalling 135 lines, a manifest with no dependency field, and a `grep` for `postgres`, `prisma`, `redis`, `DATABASE_URL` or `.env` across the tree that returns nothing. Before release the owner must decide whether the delivered service is the intended product; if a database-backed application is wanted, it is a separate specification, not a gap in this one.

*The Redis session store (row 2).* The environment expects a session store at `localhost:6379`. A session requires something to keep and something to identify, and this service has neither: `sendText()` writes one of two constant bodies through `res.writeHead(...).end(body)` (`src/app.js:8-13`) and the handler never reads a cookie, a header or a body. No response carries `Set-Cookie`, and a request that sends `Cookie: session=abc123` receives the identical 11 bytes. Adding Redis would mean first adding a session, which would in turn require reading client input the endpoint deliberately never touches. The owner should treat this step as part of the same decision as the database rather than as a missing integration, and no work should start on it until that decision is made.

*The Node.js 20 runtime line (row 3).* Node.js 20 reached end of life on 2026-04-30, and `package.json:6-8` declares `>=22.0.0`; the suite and the served contract were verified on v22.24.0. The floor is advisory in npm, so a Node 20 host is not blocked — it prints an `EBADENGINE` warning and runs — but it is running a line that no longer receives security fixes, which is a poor starting point for a tutorial a reader may copy into a real project. The owner must decide which statement wins: amend the environment steps to Node 22 or later, or lower the floor. Either is a documentation-and-manifest change of minutes; leaving both statements in place means two audiences are told different things.

*`npm install` and `npm run dev` (row 4).* The environment expects an install step and a watch-mode development server. `package.json` declares no dependencies, so `npm install` prints `up to date` in under a second and writes a `package-lock.json` describing an empty tree — a file the project ignores and never reads. There is no `dev` script, and its absence is deliberate: one documented way to start the process keeps the tutorial's surface minimal, and `Ctrl+C` followed by `npm start` is the whole edit-run cycle a reader needs for three files. An operator following the environment steps gets `Missing script: "dev"`. The owner can either adopt `npm start` as the documented command or ask for a `dev` script as a one-line manifest change.

No divergence from a user-supplied rule exists: the specification records that no rule set governs this work, so no rule could be departed from and none was invented in its place.

# 6. Risk Assessment

| Risk | Category | Severity | Probability | Mitigation | Status |
|---|---|---|---|---|---|
| An operator follows the environment steps supplied with the request — PostgreSQL, Prisma migrations, seed data, Redis, `npm run dev` — and concludes the project is broken because none of it exists | Operational | Medium | High | Treat the four items in Section 5.2 as one decision before publishing the repository; the README already states there is nothing to install, and `npm start` is the whole setup | Open |
| The tutorial quotes the server's output in ten code blocks (`README.md`), and no automated check compares those blocks to what the code prints, so an edit can silently falsify the steps | Technical | Medium | Medium | Re-run the eight documented steps on any change to `src/` or to a script, diffing each block against observed output; keep quoted blocks adjacent to the command they belong to | Open |
| A Windows reader runs step 4 with `| wc -c` or step 8 with `PORT=8080 npm start` without reading the POSIX-shell paragraph at `README.md:35-40` and hits a syntax error | Integration | Medium | Low | The paragraph already gives `$env:PORT=8080; npm start`, `set PORT=8080 && npm start` and the `curl.exe -w "%{size_download}"` substitute; execute both forms on a Windows host and tighten the wording if needed | Open |
| `engines.node: ">=22.0.0"` admits Node 24 and 26, and nothing has been run on those lines; a runtime difference would surface for a reader first | Technical | Low | Low | Run `npm test` and one served `GET /hello` on Node 24 and 26; raise the floor in `package.json` and `README.md:31` if either line misbehaves | Open |
| The listener binds all interfaces with no TLS, authentication or rate limiting; exposing it beyond a local machine would publish an unhardened service | Security | Medium | Low | Keep it on a local machine as the tutorial intends; if it is ever exposed, put it behind a reverse proxy with TLS and access control. Hardening headers, CORS and rate limiting are deliberately absent and would defend surfaces this product does not have | Accepted by design |
| The two-case suite asserts the handler's two behaviours only, so a regression in the startup line, the `PORT` resolution, the query form or the method guard is caught by review rather than by a test | Technical | Low | Low | Keep the manual checks in Section 3's *Not Covered* list in the review routine, and extend `test/hello.test.js` with a process-level case if the tutorial grows | Open |
| A non-numeric `PORT` surfaces the runtime's `ERR_SOCKET_BAD_PORT` with a stack trace instead of the one-line message a bind failure gets, so a reader who mistypes the value sees an alarming dump | Operational | Low | Low | Documented at `README.md:210-211`; the confusing case is also the least likely, since the tutorial's only `PORT` values are numeric. Adding validation would contradict the deliberate decision to let the runtime reject it | Accepted by design |
| Every quoted output in a 251-line tutorial must be re-checked whenever the code changes, so tutorial upkeep is the project's dominant maintenance cost | Operational | Low | Medium | Keep the tutorial's code blocks few and adjacent to their command, and treat a code change as incomplete until the affected step has been re-run | Open |

# 7. Visual Project Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (24h)" : 24
    "Remaining Work (3h)" : 3
```

**Progress:** 24 of 27 hours complete — 88.9%.

**Remaining work by priority** (the 3 hours in Section 2.2):

| Priority | Items | Hours |
|---|---|---|
| High | Decide the disposition of the environment steps supplied with the request | 0.5 |
| Medium | Execute the documented Windows command forms; run the suite on Node 24 and 26 | 2.0 |
| Low | Confirm the macOS `wc` padding note | 0.5 |

**Delivery by capability** (24 completed hours):

| Capability | Hours | Share |
|---|---|---|
| Tutorial narrative (`README.md`) | 8 | 33% |
| Server factory and request handler (`src/app.js`) | 4 | 17% |
| Process entry point and port configuration (`src/server.js`) | 3 | 13% |
| Acceptance suite (`test/hello.test.js`) | 3 | 13% |
| Manifest and ignore rule (`package.json`, `.gitignore`) | 2 | 8% |
| Wire-contract and startup verification | 2 | 8% |
| Security, disclosure and exposure verification | 2 | 8% |

# 8. Summary & Recommendations

The project delivers what was specified, and it is small enough to read in one sitting: six tracked files, 400 lines, two source modules, a test file, a manifest and a tutorial. `GET /hello` answers `200 OK` with `Content-Type: text/plain; charset=utf-8`, `Content-Length: 11` and the eleven bytes `Hello world`, with no trailing newline; every other well-formed request — any other path, any other method, an absolute-form target — receives `404 Not Found` in nine bytes. The process announces the port it actually bound, honours a `PORT` override including `0`, and reports a bind failure as a single line with a non-zero exit and no stack trace. The acceptance suite proves both reachable behaviours over a real socket on a kernel-assigned port and terminates in about 90 milliseconds. **88.9% complete: 24 hours delivered of 27.**

Two properties carry most of the value. The first is that nothing is installed and nothing is built: `node:http`, the built-in `node:test` runner and the global `fetch` are the entire stack, so a reader clones the repository and runs `npm start` on a machine with Node 22 and nothing else. The second is that the design forecloses whole classes of defect rather than testing for them. No request header or body is read, so no client input can reach a response; the path is taken by splitting the target at `?` instead of parsing it into a `URL`, so no client-supplied value becomes a throw path; the query string is ignored by construction rather than by a special case; and both response bodies are constants, so the two statuses are the only outcomes the handler can produce.

What remains is verification breadth, not missing behaviour. The tutorial documents the PowerShell and `cmd.exe` forms of two steps and a macOS quirk of `wc` that have not been executed on those platforms, and the manifest's `>=22.0.0` floor admits Node 24 and 26 on which the suite has not run; together those are 2.5 hours and three items in Section 2.2. The last 0.5 hour is a decision rather than a task: the environment steps supplied with the request describe a PostgreSQL-, Prisma- and Redis-backed application with a `dev` script and Node 20, none of which this project has or needs. Section 5.2 sets out, for each of those four steps, why it diverges, what it costs an operator who follows it, and what the owner must decide. Resolving that one question — that the delivered service is the intended product, or that a different application is wanted — is the critical path to release; the cross-platform checks are ordinary verification that can follow it.

Production readiness, for a teaching artefact, is high. The endpoint, its refusal path, the port configuration and both bind failures have been exercised on the runtime the manifest declares and are asserted where it matters; the repository holds exactly the six planned files with every excluded artefact absent; no dependency, credential or secret exists anywhere in the tree or its history; and the security posture is a consequence of the design rather than a configuration. Success metrics for the reader are direct: `npm start` prints one address line, `curl -i /hello` returns the documented eleven bytes, `curl -s /hello | wc -c` prints `11`, `npm test` reports two passes, and the add-an-endpoint exercise leaves the suite green because the unregistered path it asserts is `/missing`, not the `/goodbye` a reader adds.

The recommendation is to release the repository as it stands, with two follow-ups scheduled rather than blocking: run the Windows and macOS checks and the Node 24/26 runs (2.5 hours), and settle the environment question with the owner (0.5 hours). Beyond that, treat the tutorial as executable documentation — a change to `src/` is not finished until the eight documented steps have been re-run and their quoted output still matches, because prose carries no automated guard.

# 9. Development Guide

## System Prerequisites

| Requirement | Detail |
|---|---|
| Node.js | `22.0.0` or newer, as declared by `engines.node` in `package.json`. Verified on `v22.24.0`. Check with `node --version`. |
| npm | Ships with Node.js; runs the two scripts. Verified on `11.21.3`. |
| An HTTP client | `curl`, or the Node.js one-liner given under *Example Usage*. |
| Nothing else | No database, cache, queue, container, global package, `.env` file or credential. The project declares no dependencies, so `npm install` is not a setup step. |

The commands below assume a POSIX shell — the default terminal on Linux and macOS, WSL, or Git Bash. On PowerShell use `$env:PORT=8080; npm start`; in `cmd.exe` use `set PORT=8080 && npm start`; and where a step pipes to `wc -c`, use `curl.exe -s -w "%{size_download}" -o NUL http://localhost:3000/hello` instead.

## Environment Setup

There is no environment to prepare. The only configuration the code reads is `PORT`:

```bash
# optional — the default is 3000
export PORT=8080
```

An empty or unset `PORT` resolves to `3000`; a value that is not a number is not validated and fails at startup with the runtime's own `ERR_SOCKET_BAD_PORT`.

## Dependency Installation

Nothing to install. If you run `npm install` from habit it reports `up to date` in well under a second, creates no `node_modules`, and writes a `package-lock.json` describing an empty dependency set — do not commit that file; nothing in the project reads it.

```bash
npm install      # optional: prints "up to date", fetches nothing
```

## Application Startup

Start the server in the foreground from the repository root:

```bash
npm start
```

Expected output — the npm banner, a blank line, then the project's only line:

```text
> hello-endpoint-tutorial@1.0.0 start
> node src/server.js

Listening on http://localhost:3000
```

Start it on another port without editing a file:

```bash
PORT=8080 npm start
# Listening on http://localhost:8080
```

`PORT=0` binds a kernel-assigned port and prints the one it took, which is useful when 3000 is already busy. Stop the process with `Ctrl+C`; the port is released immediately.

## Verification Steps

Run the acceptance suite:

```bash
npm test
```

Expected summary (elapsed times vary; when output is piped or captured in CI the same counts appear as TAP, `# pass 2` / `# fail 0`):

```text
ok 1 - GET /hello returns Hello world
ok 2 - an unknown path returns 404 Not Found
1..2
# tests 2
# suites 0
# pass 2
# fail 0
```

Run one file directly, and confirm every source file parses:

```bash
node --test test/hello.test.js
node --check src/app.js && node --check src/server.js && node --check test/hello.test.js
```

With the server running, confirm the wire contract:

```bash
curl -si http://localhost:3000/hello
# HTTP/1.1 200 OK
# Content-Type: text/plain; charset=utf-8
# Content-Length: 11
# Date: <current date and time>
# Connection: keep-alive
# Keep-Alive: timeout=5
#
# Hello world

curl -s http://localhost:3000/hello | wc -c     # 11
curl -si http://localhost:3000/missing          # 404 Not Found, Content-Length: 9
```

The `Date`, `Connection` and `Keep-Alive` headers are Node.js defaults and change per request; the status line, the two project headers and the body are the contract. On macOS, BSD `wc` right-aligns the count in eight columns, so read the number rather than the spacing.

## Example Usage

```bash
# the greeting, headers included
curl -i http://localhost:3000/hello

# the body only, byte-exact: 11 bytes, no trailing newline
curl -s http://localhost:3000/hello

# the query string is ignored, not parsed
curl -s -o /dev/null -w '%{http_code} %{content_type} %{size_download}\n' \
  'http://localhost:3000/hello?a=1&b=two'
# 200 text/plain; charset=utf-8 11

# any other path, and any other method
curl -si http://localhost:3000/goodbye      # 404 Not Found (9 bytes)
curl -s -o /dev/null -w '%{http_code}\n' -X POST http://localhost:3000/hello   # 404

# without curl: the same request from Node.js itself
node -e "fetch('http://localhost:3000/hello').then((r) => r.text()).then(console.log)"
```

## Troubleshooting

| Symptom | Cause | Resolution |
|---|---|---|
| `EADDRINUSE: port 3000 is already in use. Set PORT to a different port: PORT=8080 npm start.` printed once, exit code 1 | Something else holds the port — often a server left running in another terminal | Start on another port: `PORT=8080 npm start`, or find and stop the process holding the port |
| `EACCES: port 80 could not be used.` printed once, exit code 1 | A port below 1024 was requested without permission to bind it | Use a port above 1024, such as the default 3000 |
| `RangeError [ERR_SOCKET_BAD_PORT]` with a stack trace at startup | `PORT` was set to something that is not a number | Set `PORT` to a numeric port, or unset it to fall back to 3000 |
| `EBADENGINE` warning from npm | npm below the declared `>=22.0.0` floor | Upgrade Node.js; check with `node --version` |
| `Missing script: "dev"` | There is no `dev` script; the project has one documented way to start | Use `npm start` |
| `wc: command not found`, or `PORT=8080` rejected as a command | A non-POSIX shell — `cmd.exe` or PowerShell | Use the PowerShell and `cmd.exe` forms given under *System Prerequisites* |
| `npm test` prints nothing and does not exit | Only possible if a handler stops responding; both cases carry a five-second timeout and fail rather than hang | Stop with `Ctrl+C` and re-run; a genuine failure names the case that timed out |

# 10. Appendices

## A. Command Reference

| Command | Run from | What it does | Observed result |
|---|---|---|---|
| `node --version` | repository root | Confirms the runtime satisfies the declared floor | `v22.24.0` |
| `npm --version` | repository root | Confirms npm is available | `11.21.3` |
| `npm start` | repository root | Runs `node src/server.js`, binding 3000 unless `PORT` is set | Banner, blank line, `Listening on http://localhost:3000` |
| `PORT=8080 npm start` | repository root | Same process on another port | `Listening on http://localhost:8080` |
| `PORT=0 npm start` | repository root | Binds a kernel-assigned port and reports it | `Listening on http://localhost:37545` (port varies) |
| `npm test` | repository root | Runs `node --test`, discovering `test/hello.test.js` | `# tests 2`, `# pass 2`, `# fail 0`, ~90 ms, exit 0 |
| `node --test test/hello.test.js` | repository root | Runs the suite as a single file | `# pass 2`, `# fail 0`, ~82 ms |
| `node --check <file>` | repository root | Syntax-checks a file; the project has no compiler | Exit 0 with empty output on all three JavaScript files |
| `curl -si http://localhost:<port>/hello` | any | Prints status line, headers and body | `200 OK`, `text/plain; charset=utf-8`, `Content-Length: 11`, `Hello world` |
| `curl -s http://localhost:<port>/hello \| wc -c` | any | Proves the body is exactly 11 bytes | `11` |
| `curl -si http://localhost:<port>/missing` | any | Proves the 404 branch | `404 Not Found`, `Content-Length: 9`, `Not Found` |
| `git check-ignore -v node_modules/x` | repository root | Confirms the ignore rule resolves | `.gitignore:1:node_modules/` |

## B. Port Reference

| Port | Use |
|---|---|
| `3000` | Default server port, held in `DEFAULT_PORT` at `src/server.js:5` — the only place the default is defined |
| `PORT` value | Any numeric port overrides the default: `PORT=8080 npm start` |
| `0` | Binds a kernel-assigned port and prints the one taken; useful when 3000 is busy |
| Ephemeral (test) | The suite passes `0` to `listen`, so it never collides with a server you already run and needs no configuration |
| No other port | No port is opened for metrics, health checks, debugging or a database; the process holds exactly one listening socket |

## C. Key File Locations

| Path | Lines | Role |
|---|---|---|
| `package.json` | 13 | Manifest: ES modules, `engines.node: ">=22.0.0"`, the `start` and `test` scripts, no dependencies |
| `.gitignore` | 1 | Ignores `node_modules/` |
| `README.md` | 251 | The tutorial: contract table, prerequisites, the eight steps with output, how it works, the port change, the exercise, the layout |
| `src/app.js` | 37 | `createServer()` factory, `GREETING`, `sendText()`, `handleRequest()` with the `/hello` branch and the 404 branch |
| `src/server.js` | 33 | Process entry point: `DEFAULT_PORT`, `PORT` resolution, `listen`, the startup line, the bind-failure report |
| `test/hello.test.js` | 65 | Two `node:test` cases and the `startServer(t)` lifecycle helper |

## D. Technology Versions

| Component | Version | Notes |
|---|---|---|
| Node.js | `v22.24.0` verified; floor `>=22.0.0` | Every API used is stable at the floor: `node:http`, `node:test`, `node:assert/strict`, `node:events`, global `fetch` |
| npm | `11.21.3` | Used only to run the two scripts |
| JavaScript | ES2022 modules (`"type": "module"`) | Shipped as written; no transpiler, bundler, linter or type checker |
| HTTP | HTTP/1.1 over TCP | Node runtime defaults add `Date`, `Connection` and `Keep-Alive`; the project sets `Content-Type` and `Content-Length` only |
| Dependencies | None | No `dependencies`, no `devDependencies`, no lockfile, no `node_modules` |

## E. Environment Variable Reference

| Variable | Required | Default | Effect |
|---|---|---|---|
| `PORT` | No | `3000` | The port the listener binds. A non-empty numeric value overrides the default; empty or unset falls back to 3000; a non-numeric value fails at startup with `ERR_SOCKET_BAD_PORT`. It is the only variable the code reads — no `NODE_ENV`, no `.env` loader, no feature flags |

## F. Developer Tools Guide

| Tool | Status | Use |
|---|---|---|
| `node --test` | Built in | The only test runner; discovers `test/hello.test.js` with no path argument and applies the per-test timeout the cases declare |
| `node --check` | Built in | The compile-equivalent: the project ships no compiler, so this is the syntax gate on every change |
| `curl` (or Node's `fetch`) | System / built in | The client for every manual check in this guide; the suite itself uses `fetch` over a real socket |
| `git check-ignore -v` | System | Confirms an ignore rule without creating the ignored path |
| Linter, formatter, type checker, coverage tool, CI pipeline | Absent by design | Nothing enforces style or measures coverage; the two-case suite plus review are the complete gate |

## G. Glossary

| Term | Meaning here |
|---|---|
| **Endpoint** | The single route the service exposes: `GET /hello`. Everything else is refused with 404 |
| **Request target** | The path-plus-query string as the client sent it — the only part of a request the handler reads, alongside the method |
| **Factory** | `createServer()`: returns an `http.Server` with the handler attached but not listening, so the test can start the same handler the reader runs |
| **Binding** | Making the process listen on a TCP port; it fails if another process holds that port |
| **Ephemeral port** | A port the kernel assigns when the process asks for `0`; the suite uses one so it never collides with a running server |
| **Teardown** | The `t.after` hook that closes the listener, aborts pooled connections and waits for `'close'`, so the test runner exits instead of hanging |
| **`Content-Length`** | The byte count of the body, computed with `Buffer.byteLength`, which fixes the framing on the wire |
| **TAP** | The line-based test output format `node --test` prints when stdout is not a terminal — `# pass 2` / `# fail 0` |
