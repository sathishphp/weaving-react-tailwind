// src/routes/ProtectedRoute.js
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";
import { ReactNode } from "react";

interface ProtectedRouteProps {
  children?: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user } = useAuth();
  /*console.log("ProtectedRoute user:", user);
  return user ? children : <Navigate to="/signin" />;*/
  // Not logged in → redirect
  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  // Logged in → render child routes or children
  return children ? children : <Outlet />;
};

export default ProtectedRoute;
