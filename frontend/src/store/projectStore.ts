import type { Minutes, Project } from "../model/generated";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

type ProjectState = {
  project: Project | null;
  setProject: (project: Project) => void;
  setName: (name: string) => void;
  setLineDuration: (minutes: Minutes) => void;
  updateEventSettings: (settings: EventSettings) => void;
};

type EventSettings = {
  name: string;
  lineDuration: Minutes;
  stopsPerLine: number;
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
    updateEventSettings: (settings) =>
      set((state) => {
        if (state.project) {
          state.project.name = settings.name;
          state.project.settings.lineDuration = settings.lineDuration;
          state.project.settings.stopsPerLine = settings.stopsPerLine;
        }
      }),
  })),
);
