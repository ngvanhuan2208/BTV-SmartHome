import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  setSession: (payload) => set(payload),
  logout: () => set({ user: null, accessToken: null })
}));
