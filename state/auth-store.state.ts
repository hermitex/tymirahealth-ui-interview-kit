import { createStore } from "zustand/vanilla";

export type AuthState = {
  isAuthenticated: boolean;
  email: string | null;
  username: string | null;
  accessToken: string | null;
  refreshToken: string | null;
};

export type AuthActions = {
  login: (data: AuthState) => void;
  logout: () => void;
};

export type AuthStore = AuthState & AuthActions;

export const defaultInitState: AuthState = {
  isAuthenticated: false,
  email: null,
  username: null,
  accessToken: null,
  refreshToken: null,
};

export const createAuthStore = (initState: AuthState = defaultInitState) => {
  return createStore<AuthStore>()((set) => ({
    ...initState,
    login: (data) => set({ ...data, isAuthenticated: true }),
    logout: () => set(defaultInitState),
  }));
};
export const authStore = createAuthStore();
