import { apiRequest } from "./apiClient";

export const fetchUserProfile = async () => {
  const response = await apiRequest("/users/profile", {
    auth: true,
  });
  return response.data;
};

export const updateUserProfileData = async (profileData) => {
  const response = await apiRequest("/users/profile", {
    method: "PUT",
    body: profileData,
    auth: true,
  });
  return response.data;
};