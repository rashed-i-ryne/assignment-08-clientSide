import { apiRequest } from "./apiClient";

export const joinEventById = async (eventId) => {
  return apiRequest(`/joins/${eventId}`, {
    method: "POST",
    auth: true,
  });
};

export const fetchJoinStatus = async (eventId) => {
  const response = await apiRequest(`/joins/status/${eventId}`, {
    auth: true,
  });
  return Boolean(response.data?.joined);
};

export const fetchMyJoinedEvents = async () => {
  const response = await apiRequest("/joins/my-joins", {
    auth: true,
  });
  return response.data || [];
};

export const leaveEvent = async (eventId) => {
  return apiRequest(`/joins/${eventId}`, {
    method: "DELETE",
    auth: true,
  });
};