import { createBrowserRouter } from "react-router";
import { redirect } from "react-router";
import type { RouteObject } from "react-router";
import { Layout } from "./components/Layout/Layout";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, loader: () => redirect("/event") },
      { path: "event" },
      { path: "travel" },
      { path: "lines" },
      { path: "lines/:lineId" },
      { path: "bars" },
      { path: "bars/:barId" },
      { path: "export" },
    ],
  },
];

export const router = createBrowserRouter(routes);
