import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

const PublicRoutes = () => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Navigate to="/home" replace /> : <Outlet />;
};

export default PublicRoutes;
