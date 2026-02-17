<<<<<<< HEAD
export interface AuthStore {
  isAuth: boolean;
  token: string | null;
  login: (token: string | null) => void;
=======
export type UserRole = "admin" | "user";

export interface AuthStore {
  isAuth: boolean;
  token: string | null;
  role: UserRole | null;
  login: (token: string, role: UserRole) => void;
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
  logout: () => void;
}
