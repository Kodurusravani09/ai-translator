import axios from "axios";
import { showErrorNotification } from "./SuccessErrorNotifications";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL|| "http://localhost:3000",
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 90000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    const enviornment = import.meta.env.VITE_NODE_ENV;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if(enviornment)
    {
      config.headers["Environment"] = enviornment;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("adminDetails");
      localStorage.removeItem("diDetails");

      showErrorNotification("Token expired. Please log in again.");

      setTimeout(() => {
        window.location.href = "/login";
      }, 1000);

      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
