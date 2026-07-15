import { Routes, Route } from "react-router-dom";
import Home from "../pages/public/Home";
import Login from "../pages/public/Login";

import AdminDashboard from "../pages/admin/Dashboard";
import StudentDashboard from "../pages/student/Dashboard";
import ApplicationForm from "../pages/student/ApplicationForm";

import PrivateRoute from "./PrivateRoute";
import RoleRoute from "./RoleRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      {/* 👉 INSCRIPTION PUBLIQUE */}
      <Route path="/student/application" element={<ApplicationForm />} />

      {/* ADMIN */}
      <Route
        path="/admin/dashboard"
        element={
          <PrivateRoute>
            <RoleRoute role="admin">
              <AdminDashboard />
            </RoleRoute>
          </PrivateRoute>
        }
      />

      {/* STUDENT */}
      <Route
        path="/student/dashboard"
        element={
          <PrivateRoute>
            <RoleRoute role="student">
              <StudentDashboard />
            </RoleRoute>
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
