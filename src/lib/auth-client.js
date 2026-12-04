import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const BACKEND_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/+$/, "");

const TOKEN_KEY = "goodroots_jwt";

export const getStoredToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
};

export const clearStoredToken = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
};

export const getUserFromStoredJwt = () => {
  const token = getStoredToken();
  if (!token) return null;

  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));

    if (payload.exp && payload.exp * 1000 < Date.now()) {
      clearStoredToken();
      return null;
    }

    return {
      id: payload.sub || payload.id,
      name: payload.name || "User",
      email: payload.email || "",
      image: payload.image || null,
    };
  } catch {
    clearStoredToken();
    return null;
  }
};

export const authClient = createAuthClient({
  baseURL: BACKEND_BASE_URL,
  plugins: [jwtClient()],
  fetchOptions: {
    credentials: "include",
    onSuccess: (ctx) => {
      const jwt = ctx.response.headers.get("set-auth-jwt");
      if (jwt && typeof window !== "undefined") {
        localStorage.setItem(TOKEN_KEY, jwt);
      }
    },
  },
});