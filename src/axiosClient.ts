import axios, { type AxiosRequestConfig } from "axios";

/** Same origin axios uses; use for `<a href>` and other non-axios URLs (relative paths resolve against the SPA host). */
export function getApiBaseUrl(): string {
  return import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
}

const apiUrl = getApiBaseUrl();

const rawClient = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
});

rawClient.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error.response?.data ?? error),
);

export type AxiosUnwrappedClient = {
  get<T>(url: string, config?: AxiosRequestConfig): Promise<T>;
  post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>;
  put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>;
  patch<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>;
  delete<T>(url: string, config?: AxiosRequestConfig): Promise<T>;
  defaults: typeof rawClient.defaults;
  interceptors: typeof rawClient.interceptors;
};

const axiosClient = rawClient as unknown as AxiosUnwrappedClient;

export default axiosClient;
