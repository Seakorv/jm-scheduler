import { createBrowserRouter } from "react-router";
import { redirect } from "react-router";
import type { RouteObject } from "react-router";
import { Layout } from "./components/Layout/Layout";
import { EventView } from "./views/Event/EventView";
import { TravelView } from "./views/Travel/TravelView";
import { LinesView } from "./views/Lines/LinesView";
import { LineView } from "./views/Lines/LineView";
import { BarsView } from "./views/Bars/BarsView";
import { BarView } from "./views/Bars/BarView";
import { ExportView } from "./views/Export/ExportView";
import { NotFoundView } from "./views/NotFound/NotFoundView";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, loader: () => redirect("/event") },
      { path: "event", Component: EventView },
      { path: "travel", Component: TravelView },
      { path: "lines", Component: LinesView },
      { path: "lines/:lineId", Component: LineView },
      { path: "bars", Component: BarsView },
      { path: "bars/:barId", Component: BarView },
      { path: "export", Component: ExportView },
      { path: "*", Component: NotFoundView },
    ],
  },
];

export const router = createBrowserRouter(routes);
