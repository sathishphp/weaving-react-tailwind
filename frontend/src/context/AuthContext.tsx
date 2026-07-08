import { createContext, useContext, useState, useEffect } from "react";
import { AuthContextType } from "../types";
import { tokenService } from "../services/tokenService";
import { AuthAPI } from "../api/authApi";
import toast from "react-hot-toast";

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [auth, setAuth] = useState({
    accessToken: tokenService.getLocalAccessToken(),
  });
  const [user, setUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<"admin" | "user">();
  // Load user on refresh
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      //getProfile();
      date();
      time();
    }
  }, []);

  useEffect(() => {
    // On mount, check token validity with server
    async function checkAuth() {
      try {
        // pretend fetch to validate token
        const res = await AuthAPI.refreshToken();
        const { accessToken, employee } = res.data;
        tokenService.setTokens(res.data);
        setUser(employee);
        setUserRole(employee.role);
        setUserRole(employee.role);
      } catch { }
    }
    checkAuth();
  }, []);

  const getProfile = async () => {
    try {
      const res = await AuthAPI.refreshToken();
      const { accessToken, employee } = res.data;

      if (accessToken) {
        tokenService.setTokens(res.data);
        setUser(employee);
        setUserRole(employee.role);
        return true;
      } else {
        toast.error("Failed to refresh profile.");
        logout();
        return false;
      }
    } catch (err) {
      toast.error("Failed to refresh profile.");
      logout();
      return false;
    }
  };

  const login = async (form: any) => {
    try {
      const res = await AuthAPI.signin(form);
      const { accessToken, employee } = res.data;
      if (accessToken) {
        tokenService.setTokens(res.data);
        setAuth({ accessToken: accessToken });
        setUser(employee);
        return true;
      } else {
        setAuth({ accessToken: null });
        tokenService.clearTokens();
        return false;
      }
    } catch (error) {
      setAuth({ accessToken: null });
      tokenService.clearTokens();
      toast.error("Login failed. Please check your credentials.");
      return false;
    }
  };

  const date = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const day = now.getDate().toString().padStart(2, "0");
    return `${day}-${month}-${year}`;
  };

  const time = () => {
    const now = new Date().toLocaleTimeString([], {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    return now;
  };

  const logout = () => {
    tokenService.clearTokens();
    setAuth({ accessToken: null });
  };

  const getToken = () => localStorage.getItem("accessToken");
  const isAuthenticated = () => !!user;
  return (
    <AuthContext.Provider
      value={{
        auth,
        login,
        logout,
        isAuthenticated,
        getToken,
        user,
        date,
        time,
        userRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

//export const useAuth = () => useContext(AuthContext);
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
