import { apiRequest } from "./apiClient";

export const fetchUpcomingEvents = async () => {
  const response = await apiRequest("/events");
  return response.data || [];
};

export const fetchRecentUpcomingEvents = async () => {
  const response = await apiRequest("/events/recent");
  return response.data || [];
};

export const fetchEventById = async (eventId) => {
  const response = await apiRequest(`/events/${eventId}`);
  return response.data;
};

export const fetchMyEvents = async () => {
  const response = await apiRequest("/events/my-events", {
    auth: true,
  });
  return response.data || [];
};

export const createNewEvent = async (eventData) => {
  const response = await apiRequest("/events", {
    method: "POST",
    body: eventData,
    auth: true,
  });
  return response.data;
};

export const updateEventById = async (eventId, eventData) => {
  const response = await apiRequest(`/events/${eventId}`, {
    method: "PUT",
    body: eventData,
    auth: true,
  });
  return response.data;
};

export const deleteEventById = async (eventId) => {
  const response = await apiRequest(`/events/${eventId}`, {
    method: "DELETE",
    auth: true,
  });
  return response.data;
};