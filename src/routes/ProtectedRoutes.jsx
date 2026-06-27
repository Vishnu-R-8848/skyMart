import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

const ProtectedRoutes = () => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoutes;
