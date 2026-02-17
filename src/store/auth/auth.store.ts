<<<<<<< HEAD
import type { AuthStore } from "./types";
=======
import type { AuthStore, UserRole } from "./types";
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuth: false,
      token: null,
<<<<<<< HEAD

      login: (token: string | null) =>
        set({
          token: token,
=======
      role: null,

      login: (token: string, role: UserRole) =>
        set({
          token,
          role,
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
          isAuth: true,
        }),

      logout: () =>
        set({
          token: null,
<<<<<<< HEAD
=======
          role: null,
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
          isAuth: false,
        }),
    }),
    {
      name: "auth-store",
    }
  )
);
