import type { Minutes, Project } from "../model/generated";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

type ProjectState = {
  project: Project | null;
  setProject: (project: Project) => void;
  setName: (name: string) => void;
  setLineDuration: (minutes: Minutes) => void;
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
  })),
);
