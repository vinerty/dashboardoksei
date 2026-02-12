export interface AuthStore {
  isAuth: boolean;
  token: string | null;
  login: (token: string | null) => void;
  logout: () => void;
}
