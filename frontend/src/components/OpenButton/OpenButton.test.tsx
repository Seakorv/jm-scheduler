// Claude generated tests
import fi from "@shared/i18n/fi.json";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { fileOpen } from "browser-fs-access";
import { http, HttpResponse } from "msw";
import { beforeEach, describe, expect, it, vi } from "vitest";
import example from "../../../../examples/2026.jvms.json";
import { useProjectStore } from "../../store/projectStore";
import { useToastStore } from "../../store/toastStore";
import { renderAt } from "../../test/renderApp";
import { server } from "../../test/server";

// jsdom has no native file picker, so the picker is replaced with a mock.
// Everything after it (api.ts, the mutation, the toast) runs for real.
vi.mock("browser-fs-access", () => ({ fileOpen: vi.fn(), fileSave: vi.fn() }));

/** The "user" picks a file containing `text`. */
function pickFile(text: string) {
  vi.mocked(fileOpen).mockResolvedValue(
    new File([text], "test.jvms.json", { type: "application/json" }),
  );
}

/** The fake backend answers validate with an error. */
function validateFails(status: number, code: string) {
  server.use(
    http.post("/api/project/validate", () =>
      HttpResponse.json({ code, message: "server detail" }, { status }),
    ),
  );
}

async function clickOpen() {
  const user = userEvent.setup();
  await user.click(await screen.findByRole("button", { name: fi.open.open }));
}

beforeEach(() => {
  useProjectStore.setState(useProjectStore.getInitialState(), true);
  useToastStore.setState(useToastStore.getInitialState(), true);
  vi.mocked(fileOpen).mockReset();
});

describe("OpenButton", () => {
  it("a broken file shows the translated error and keeps the project", async () => {
    validateFails(400, "badRequest");
    pickFile('{"name": "rikki"');
    renderAt("/event");

    await clickOpen();

    expect(await screen.findByText(fi.errors.badRequest)).toBeInTheDocument();
    expect(useProjectStore.getState().project).toBeNull();
  });

  it("a file from a newer version shows its own error", async () => {
    validateFails(422, "unsupportedVersion");
    pickFile('{"schemaVersion": 999}');
    renderAt("/event");

    await clickOpen();

    expect(
      await screen.findByText(fi.errors.unsupportedVersion),
    ).toBeInTheDocument();
    expect(useProjectStore.getState().project).toBeNull();
  });

  it("cancelling the picker sends nothing and shows no toast", async () => {
    // No validate handler: if a request were sent, MSW would fail the test.
    vi.mocked(fileOpen).mockRejectedValue(
      new DOMException("cancelled", "AbortError"),
    );
    renderAt("/event");

    await clickOpen();

    await waitFor(() => {
      expect(fileOpen).toHaveBeenCalledOnce();
    });
    expect(useToastStore.getState().toasts).toHaveLength(0);
    expect(screen.queryByText(fi.errors.unknown)).not.toBeInTheDocument();
  });

  it("a valid file goes into the store and opens the event view", async () => {
    server.use(
      http.post("/api/project/validate", () => HttpResponse.json(example)),
      // The badge evaluates the new project; an empty result is enough here.
      http.post("/api/evaluate", () =>
        HttpResponse.json({ lines: [], bars: {}, stats: {}, violations: [] }),
      ),
    );
    pickFile(JSON.stringify(example));
    const router = renderAt("/travel");

    await clickOpen();

    await waitFor(() => {
      expect(useProjectStore.getState().project?.name).toBe(example.name);
    });
    await waitFor(() => {
      expect(router.state.location.pathname).toBe("/event");
    });
    expect(useToastStore.getState().toasts).toHaveLength(0);
  });
});
