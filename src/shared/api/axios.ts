import axios, { type AxiosInstance, type InternalAxiosRequestConfig, AxiosError } from "axios"

const API_URL = import.meta.env.VITE_API_URL || "https://api.maison-noir.example.com"

export const TOKEN_KEY = "maison_noir_token"

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
})

// Request interceptor — attach auth token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// Response interceptor — normalize errors, handle 401
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; errors?: Record<string, string[]> }>) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY)
      // Soft redirect — actual flow handled in slice
      if (typeof window !== "undefined" && !window.location.pathname.startsWith("/auth")) {
        window.dispatchEvent(new CustomEvent("auth:unauthorized"))
      }
    }

    const normalized = {
      message:
        error.response?.data?.message ||
        error.message ||
        "Произошла ошибка. Попробуйте позже.",
      status: error.response?.status,
      errors: error.response?.data?.errors,
    }

    return Promise.reject(normalized)
  },
)
