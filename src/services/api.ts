import axios from "axios";
import { BASE_API_URL } from "../config/constants";
import AsyncStorage from "@react-native-async-storage/async-storage";

// import { showToast } from "../components/Toast"; // if you have a toast system

export const api = axios.create({
  baseURL: BASE_API_URL,
  timeout: 15000, // 15s timeout
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Request interceptor (optional)
// Add auth token automatically if exists

api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem("accessToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.warn("Error fetching token from AsyncStorage", err);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

//  Response interceptor (global error handling)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status;

      // Handle common status codes
      if (status === 401) {
        console.warn("Unauthorized – redirecting to login.");
        // Optionally trigger logout or refresh token here
        // window.location.href = "/login"; (web)
      } else if (status >= 500) {
        console.error("Server error:", error.response.data);
        // showToast("Server error. Please try again later.");
      } else {
        console.error(
          `API Error ${status}:`,
          error.response.data?.message || error.message
        );
        // showToast(error.response.data?.message || "Something went wrong");
      }
    } else if (error.request) {
      console.error("Network error or no response:", error.message);
      // showToast("Network error. Check your internet connection.");
    } else {
      console.error("Unexpected error:", error.message);
    }

    return Promise.reject(error); // keep rejection so screens can handle it if needed
  }
);
