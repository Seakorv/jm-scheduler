import { setupServer } from "msw/node";

// The fake backend for tests. It starts with no handlers: each test adds
// the responses it needs with `server.use(...)`.
export const server = setupServer();
