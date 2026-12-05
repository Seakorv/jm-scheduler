// Claude generated tests
import fi from "@shared/i18n/fi.json";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { describe, expect, it } from "vitest";
import { routes } from "./router";

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  // A fresh client per test, so no cached data leaks between tests.
  const queryClient = new QueryClient();
  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return router;
}

describe("router", () => {
  it("redirects / to /event", async () => {
    const router = renderAt("/");

    await waitFor(() => {
      expect(router.state.location.pathname).toBe("/event");
    });
    expect(screen.getByRole("link", { name: fi.nav.event })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it.each([
    ["/event", fi.nav.event],
    ["/travel", fi.nav.travel],
    ["/lines", fi.nav.lines],
    ["/lines/some-line", fi.nav.lines],
    ["/bars", fi.nav.bars],
    ["/bars/some-bar", fi.nav.bars],
    ["/export", fi.nav.export],
  ])("%s shows the layout with %s active", async (path, activeTab) => {
    renderAt(path);

    expect(
      await screen.findByRole("heading", { name: fi.app.title }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: activeTab })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      screen
        .getAllByRole("link")
        .filter((link) => link.getAttribute("aria-current") === "page"),
    ).toHaveLength(1);
  });

  it("unknown path shows the 404 page inside the layout", async () => {
    renderAt("/no-such-page");

    expect(
      await screen.findByRole("heading", { name: fi.notFound.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: fi.app.title }),
    ).toBeInTheDocument();
    expect(
      screen
        .getAllByRole("link")
        .filter((link) => link.getAttribute("aria-current") === "page"),
    ).toHaveLength(0);
  });

  it("clicking a tab navigates to it", async () => {
    const user = userEvent.setup();
    const router = renderAt("/event");

    await user.click(await screen.findByRole("link", { name: fi.nav.bars }));

    expect(router.state.location.pathname).toBe("/bars");
    expect(screen.getByRole("link", { name: fi.nav.bars })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});
