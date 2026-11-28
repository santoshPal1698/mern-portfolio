// src/Api/axiosClient.js

import axios from "axios";
import { getUserData, logout } from "../services/AuthService";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://sptech-api-v1.onrender.com/api/v1/";

console.log("Api Base Url", API_BASE_URL);

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Backward compatibility property
axiosClient.ApiBaseUrl = API_BASE_URL;

// ===============================
// Request Interceptor
// ===============================

axiosClient.interceptors.request.use(
  (config) => {
    const userData = getUserData();
    let token = null;

    if (userData) {
      if (typeof userData === "string") {
        token = userData;
      } else if (typeof userData === "object") {
        token =
          userData?.token ||
          userData?.accessToken ||
          userData?.jwt ||
          userData?.data?.token ||
          userData?.userData?.token;
      }
    }

    if (!token) {
      try {
        const storedUser = localStorage.getItem("USER");
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          token =
            typeof parsed === "string"
              ? parsed
              : parsed?.token ||
                parsed?.accessToken ||
                parsed?.jwt ||
                parsed?.data?.token ||
                parsed?.userData?.token;
        }
      } catch (e) {
        // ignore parse error
      }
    }

    if (!token) {
      token = localStorage.getItem("token");
    }

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ===============================
// Response Interceptor
// ===============================

axiosClient.interceptors.response.use(
  (response) => {
    return response;
  },

  async (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      // Token expired / invalid token
      logout();

      // Optional:
      // window.location.href = "/login";
    }

    if (status === 403) {
      console.error("Access denied");
    }

    if (!error.response) {
      console.error("Network error or server unavailable");
    }

    return Promise.reject(error);
  }
);

export default axiosClient;