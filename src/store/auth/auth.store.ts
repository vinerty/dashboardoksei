import type { AuthStore } from "./types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuth: false,
      token: null,

      login: (token: string | null) =>
        set({
          token: token,
          isAuth: true,
        }),

      logout: () =>
        set({
          token: null,
          isAuth: false,
        }),
    }),
    {
      name: "auth-store",
    }
  )
);
