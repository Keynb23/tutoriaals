import { create } from "zustand";
import type { User } from "../schemas/user.schema";

// Zustand: global singleton store
// Anything in here is accessible from any component without prop drilling.
// Contrast with Jotai atoms — those are scoped/composable.

interface UserStore {
  currentUser: User | null;
  isAuthenticated: boolean;
  setUser: (user: User) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  currentUser: null,
  isAuthenticated: false,

  setUser: (user) =>
    set({
      currentUser: user,
      isAuthenticated: true,
    }),

  clearUser: () =>
    set({
      currentUser: null,
      isAuthenticated: false,
    }),
}));
