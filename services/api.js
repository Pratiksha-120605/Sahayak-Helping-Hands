import axios from "axios";

const TOKEN_KEY = "sahayak_token";
const ROLE_KEY = "sahayak_role";

const rawBaseUrl = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"
)
  .trim()
  .replace(/\/+$/, "");

const baseURL = rawBaseUrl.endsWith("/api") ? rawBaseUrl : `${rawBaseUrl}/api`;

const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      error.userMessage =
        error.code === "ECONNABORTED"
          ? "Request timed out. Please try again."
          : "Unable to reach the server. Please check if the backend is running.";
      return Promise.reject(error);
    }

    const requestUrl = error.config?.url || "";
    const isAuthLoginCall =
      requestUrl.includes("/login") || requestUrl.includes("/signup");

    if (
      error.response.status === 401 &&
      !isAuthLoginCall &&
      localStorage.getItem(TOKEN_KEY)
    ) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(ROLE_KEY);
      window.dispatchEvent(new CustomEvent("sahayak:unauthorized"));
    }

    return Promise.reject(error);
  }
);

export const getApiErrorMessage = (
  err,
  fallback = "Something went wrong. Please try again."
) =>
  err?.response?.data?.error ||
  err?.response?.data?.message ||
  err?.userMessage ||
  fallback;

export { TOKEN_KEY, ROLE_KEY };
export default api;
