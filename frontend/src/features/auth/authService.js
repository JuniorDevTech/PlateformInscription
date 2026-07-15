import api from "../../services/api";

/* ================= LOGIN ================= */
export const loginUser = async (credentials) => {
  return await api.post("/auth/login", credentials);
};

/* ================= REGISTER (optionnel) ================= */
export const registerUser = async (data) => {
  return await api.post("/auth/register", data);
};

/* ================= LOGOUT ================= */
/**
 * Avec JWT, le logout est côté client.
 * On supprime simplement le token du localStorage.
 */
export const logoutUser = () => {
  localStorage.removeItem("auth");
};
