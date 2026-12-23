import { createServer } from './app.js';

// The default port is a named constant because it is defined once here and
// nowhere else in the source: the README names DEFAULT_PORT as the one place to
// change the default, and the outputs its steps quote are that default rather
// than a second definition of it.
const DEFAULT_PORT = 3000;

// PORT reaches the process as a string, so it is converted here. The value is
// deliberately not validated: a non-numeric PORT is rejected by listen() with
// the runtime's own ERR_SOCKET_BAD_PORT. `||` also makes an empty PORT fall
// back exactly like an unset one.
const port = Number(process.env.PORT || DEFAULT_PORT);

const server = createServer();

server.listen(port, () => {
  // The bound port is read back from the server so the line reports the address
  // the process actually holds rather than the one it asked for.
  console.log(`Listening on http://localhost:${server.address().port}`);
});

server.on('error', (error) => {
  // Only the code and the port are printed, never the Error object: a stack
  // trace would bury the one line that tells the reader what to change.
  console.error(
    error.code === 'EADDRINUSE'
      ? `EADDRINUSE: port ${port} is already in use. Set PORT to a different port: PORT=8080 npm start.`
      : `${error.code}: port ${port} could not be used.`,
  );

  // Setting the exit code (instead of calling process.exit) lets the failed
  // server finish closing on its own before the process ends non-zero.
  process.exitCode = 1;
});
