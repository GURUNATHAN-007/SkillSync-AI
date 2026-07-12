import api from "./api";

export const loginUser = (data) => {
  return api.post("/auth/login/", data);
};

export const registerUser = (data) => {
  return api.post("/auth/register/", data);
};

export const getProfile = () => {
  return api.get("/auth/profile/");
};

export const updateProfile = (data) => {
  return api.put("/auth/profile/update/", data);
};

export const logoutUser = (refresh) => {
  return api.post("/auth/logout/", { refresh });
};
