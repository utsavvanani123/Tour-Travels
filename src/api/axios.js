import axios from "axios";

const instance = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL,
});

// 👉 Request interceptor: attach token
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 👉 Response interceptor: handle expired token
instance.interceptors.response.use(
  (response) => response, // success case
  (error) => {
    // Check if backend sent "Token expired" or 401 Unauthorized
    if (
      error.response &&
      error.response.status === 401 &&
      (error.response.data.message === "Token expired" ||
        error.response.data.message === "Invalid token")
    ) {
      // remove token from storage
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      // optional: show alert
      
      // redirect to login page
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default instance;
