import api from "../../api/axios";

// Login API
export const loginApi = (data) => api.post("/auth/login", data);

// Signup API
export const signupApi = (data) => api.post("/auth/signup", data);

export const getUsers = () => api.get("/users");
export const createUser = (payload) => api.post("/users", payload);
