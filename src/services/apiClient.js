import {
  authClient,
  BACKEND_BASE_URL,
  clearStoredToken,
  getStoredToken,
  isJwtExpired,
  setStoredToken,
} from "@/lib/auth-client";

const API_BASE_URL = `${BACKEND_BASE_URL}/api/v1`;

const getAuthToken = async () => {
  const storedToken = getStoredToken();

  if (storedToken) {
    if (!isJwtExpired(storedToken)) {
      return storedToken;
    }
    clearStoredToken();
  }

  const { data, error } = await authClient.token();
  if (error || !data?.token) {
    throw new Error("Your session has expired. Please log in again.");
  }

  setStoredToken(data.token);
  return data.token;
};

export const apiRequest = async (endpoint, options = {}) => {
  const { auth = false, headers = {}, body, ...restOptions } = options;

  const requestHeaders = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (auth) {
    const token = await getAuthToken();
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const response = await fetch(`${API_BASE_URL}${normalizedEndpoint}`, {
    ...restOptions,
    headers: requestHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (auth && response.status === 401) {
    clearStoredToken();
  }

  const payload = await response.json().catch(() => ({
    success: false,
    message: "Invalid server response.",
  }));

  if (!response.ok || payload.success === false) {
    const firstFieldError = payload.errors?.[0]?.message;
    throw new Error(
      firstFieldError || payload.message || `Request failed (${response.status})`
    );
  }

  return payload;
};