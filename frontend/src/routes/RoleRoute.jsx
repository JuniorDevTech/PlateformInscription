import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function RoleRoute({ children, role }) {
  const { user, isAuthenticated, loading } = useAuth();

  // 🔥 Attendre que Redux hydrate
  if (loading) return null;

  // 🔒 Si pas connecté
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 🔒 Si mauvais rôle
  if (!user || user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}
