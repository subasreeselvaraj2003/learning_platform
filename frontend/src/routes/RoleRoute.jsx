// src/routes/RoleRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RoleRoute({ children, allowedRoles }) {
  const { token, role, loading } = useAuth();

  if (loading) return null;
  if (!token) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(role)) return <Navigate to="/" replace />;

  // if you wrap a layout (<RoleRoute><Layout/></RoleRoute>) use children
  // otherwise allow nested routes via Outlet
  return children ? children : <Outlet />;
}
