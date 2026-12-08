import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

export type ToastItem = {
  id: string;
  message: string;
};

type ToastState = {
  toasts: ToastItem[];
  showToast: (message: string) => void;
  dismissToast: (id: string) => void;
};

export const useToastStore = create<ToastState>()(
  immer((set) => ({
    toasts: [],

    showToast: (message) =>
      set((state) => {
        state.toasts.push({ id: crypto.randomUUID(), message });
      }),

    dismissToast: (id) =>
      set((state) => {
        state.toasts = state.toasts.filter((toast) => toast.id !== id);
      }),
  })),
);
