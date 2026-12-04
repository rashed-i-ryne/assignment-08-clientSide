import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const BACKEND_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/+$/, "");

const getAuthBaseUrl = () => {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
};

const TOKEN_KEY = "goodroots_jwt";
const AUTH_EVENT = "goodroots-auth-change";

const notifyAuthChange = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_EVENT));
  }
};

export const getStoredToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
};

export const setStoredToken = (token) => {
  if (typeof window === "undefined" || !token) return;
  localStorage.setItem(TOKEN_KEY, token);
  notifyAuthChange();
};

export const clearStoredToken = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  notifyAuthChange();
};

export const subscribeToAuthToken = (callback) => {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(AUTH_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AUTH_EVENT, callback);
  };
};

export const isJwtExpired = (token) => {
  if (!token) return true;
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return Boolean(payload.exp && payload.exp * 1000 < Date.now());
  } catch {
    return true;
  }
};

export const getUserFromStoredJwt = () => {
  const token = getStoredToken();
  if (!token || isJwtExpired(token)) return null;

  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));

    return {
      id: payload.sub || payload.id,
      name: payload.name || "User",
      email: payload.email || "",
      image: payload.image || null,
    };
  } catch {
    return null;
  }
};

export const authClient = createAuthClient({
  baseURL: getAuthBaseUrl(),
  plugins: [jwtClient()],
  fetchOptions: {
    credentials: "include",
    onSuccess: (ctx) => {
      const jwt = ctx.response?.headers?.get("set-auth-jwt");
      if (jwt) {
        setStoredToken(jwt);
      }
    },
  },
});