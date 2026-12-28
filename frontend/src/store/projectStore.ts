import type {
  Location,
  LocationId,
  Minutes,
  Project,
  Settings,
} from "../model/generated";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { findLocation } from "../utils/findLocation";
import { v7 } from "uuid";

type ProjectState = {
  project: Project | null;
  setProject: (project: Project) => void;
  setName: (name: string) => void;
  setLineDuration: (minutes: Minutes) => void;
  updateEventSettings: (settings: EventSettings) => void;
  updateLocation: (
    id: LocationId,
    details: Pick<Location, "name" | "address">,
  ) => void;
  addArea: (name: string) => void;
};

type EventSettings = {
  name: string;
  settings: Partial<Settings>;
};

export const useProjectStore = create<ProjectState>()(
  immer((set) => ({
    project: null,
    setProject: (project) => set({ project }),
    setName: (name) =>
      set((state) => {
        if (state.project) state.project.name = name;
      }),
    setLineDuration: (minutes) =>
      set((state) => {
        if (state.project) state.project.settings.lineDuration = minutes;
      }),
    updateEventSettings: ({ name, settings }) =>
      set((state) => {
        if (state.project) {
          state.project.name = name;
          Object.assign(state.project.settings, settings);
        }
      }),
    updateLocation: (id, details) =>
      set((state) => {
        if (state.project) {
          const location = findLocation(state.project, id);
          if (location) {
            location.name = details.name;
            location.address = details.address;
          }
        }
      }),
    addArea: (name) =>
      set((state) => {
        if (state.project) {
          state.project.areas.push({ id: v7(), name });
        }
      }),
  })),
);
