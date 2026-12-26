import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:5000",
  plugins: [jwtClient()],
});

const getFallbackToken = (): string => {
  if (typeof window === "undefined") return "";
  try {
    const direct =
      window.localStorage.getItem("token") ||
      window.localStorage.getItem("auth_token") ||
      window.localStorage.getItem("accessToken") ||
      "";
    if (direct) return direct;

    const rawUser = window.localStorage.getItem("user");
    if (rawUser) {
      const parsed = JSON.parse(rawUser);
      if (parsed?.token) return parsed.token;
    }
  } catch {
    // ignore storage errors
  }
  return "";
};

export const getAuthHeaders = async () => {
  let token = "";

  try {
    const res = await authClient.token();
    token = res?.data?.token || "";
  } catch {
    token = "";
  }

  if (!token) {
    token = getFallbackToken();
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};
