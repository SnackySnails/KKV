import { api } from "../../lib/api-client";
import type {
  LoginRequest,
  RegisterRequest,
  TokenResponse,
  User,
} from "./auth.types";

export const authApi = {
  login: async (credentials: LoginRequest): Promise<TokenResponse> => {
    const { data } = await api.post<TokenResponse>("/auth/login", credentials);
    return data;
  },

  register: async (payload: RegisterRequest): Promise<User> => {
    const { data } = await api.post<User>("/auth/register", payload);
    return data;
  },

  getMe: async (): Promise<User> => {
    const { data } = await api.get<User>("/auth/me");
    return data;
  },
};
