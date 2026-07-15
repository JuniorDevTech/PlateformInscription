import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

/**
 * 🔐 Interceptor JWT (corrigé pour "auth")
 */
api.interceptors.request.use(
  (config) => {
    const storedAuth = JSON.parse(localStorage.getItem("auth"));

    if (storedAuth?.token) {
      config.headers.Authorization = `Bearer ${storedAuth.token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

/**
 * ❌ Gestion globale 401 (token expiré)
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("auth");

      // 🔥 Redirection propre
      window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);

export default api;
