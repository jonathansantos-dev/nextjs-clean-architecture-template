import axios, { AxiosInstance, AxiosResponse } from "axios";

/**
 * apiClient
 *
 * Centralized Axios instance for all HTTP calls in the infrastructure layer.
 * Base URL and default headers are configured in one place — changing the
 * API endpoint requires zero changes outside this file.
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "https://api.example.com",
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request interceptor — attach auth token if present
apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Response interceptor — normalize errors into a consistent shape
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      const message =
        data?.message ?? `Request failed with status ${status}`;
      return Promise.reject(new Error(message));
    }
    if (error.request) {
      return Promise.reject(
        new Error("No response received. Check your network connection.")
      );
    }
    return Promise.reject(error);
  }
);

export default apiClient;
