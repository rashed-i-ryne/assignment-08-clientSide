import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

const rawBackendUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const BACKEND_BASE_URL = rawBackendUrl
  .trim()
  .replace(/\/api\/v1\/?$/, "")
  .replace(/\/+$/, "");

export const authClient = createAuthClient({
  baseURL: BACKEND_BASE_URL,
  plugins: [jwtClient()],
  fetchOptions: {
    credentials: "include",
  },
});