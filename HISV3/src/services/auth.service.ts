import { apiClient } from "@/lib/axios";
import type { AuthTokens, LoginCredentials, User } from "@/types";

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthTokens> {
    const response = await apiClient.post<AuthTokens>(
      "/auth/login/",
      credentials,
    );
    return response.data;
  },

  async getCurrentUser(): Promise<User> {
    const response = await apiClient.get<User>("/auth/user/");
    return response.data;
  },

  async logout(): Promise<void> {
    const refreshToken = localStorage.getItem("refresh_token");
    if (refreshToken) {
      try {
        await apiClient.post("/auth/logout/", { refresh: refreshToken });
      } catch (error) {
        console.error("Logout error:", error);
      }
    }
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  },

  async refreshToken(refresh: string): Promise<AuthTokens> {
    const response = await apiClient.post<AuthTokens>("/auth/token/refresh/", {
      refresh,
    });
    return response.data;
  },
};
