import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll } from "vitest";
import "../i18n";
import { server } from "./server";

// Any request without a handler fails the test, so a forgotten mock is loud.
beforeAll(() => {
  server.listen({ onUnhandledFrame: "error" });
});

afterEach(() => {
  cleanup();
  // Drop handlers added with server.use() so they don't leak into the next test.
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});
