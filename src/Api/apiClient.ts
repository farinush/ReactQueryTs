import axios, {
  AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { refreshTokenPost } from "./auth";
import { deleteCookie, getCookie, setCookie } from "./cookie";

export const apiTs = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

apiTs.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getCookie("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

interface ApiErrorResponse {
  message?: string;
  detail?: string;
}

interface CustomError extends Error {
  info?: ApiErrorResponse;
  status?: number;
}

interface RetryRequestConfig extends InternalAxiosRequestConfig {
  reTry?: boolean;
}
apiTs.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError<ApiErrorResponse>) => {
    const originalRequest = error.config as RetryRequestConfig;
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest.reTry
    ) {
      try {
        originalRequest.reTry = true;
        const newToken: string = await refreshTokenPost();
        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        setCookie("token", newToken);
        return apiTs(originalRequest);
      } catch (refreshError: unknown) {
        deleteCookie("token");
        deleteCookie("refreshToken");
        window.location.href = "/";
        return Promise.reject(
          new Error(
            refreshError instanceof Error
              ? refreshError.message
              : "Session expired. Please login again.",
          ),
        );
      }
    }
    const err: CustomError = new Error(
      error.response?.data?.message ||
        error.response?.data?.detail ||
        error.message ||
        "request failed",
    );
    err.info = error.response?.data;
    err.status = error.response?.status;
    return Promise.reject(err);
  },
);
