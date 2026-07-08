import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

export const PrivateRoute: React.FC = () => {
  const { isAuthenticated } = useAuth();
  console.log("PrivateRoute isAuthenticated:", isAuthenticated());
  const location = useLocation();

  // If logged in, render child routes; otherwise redirect to /login
  return isAuthenticated() ? (
    <Outlet />
  ) : (
    <Navigate
      to="/signin"
      replace
      state={{ from: location }} // remember original page
    />
  );
};
