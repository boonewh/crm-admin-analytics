import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

type AdminUser = {
  id: number;
  email: string;
  roles: string[];
};

type AuthContextType = {
  token: string | null;
  user: AdminUser | null;
  login: (newToken: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();

  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("admin_token")
  );
  const [user, setUser] = useState<AdminUser | null>(() => {
    const stored = localStorage.getItem("admin_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (newToken: string) => {
    try {
      const payload = JSON.parse(atob(newToken.split(".")[1]));

      // Verify admin role
      if (!payload.roles || !payload.roles.includes("admin")) {
        throw new Error("Admin access required");
      }

      const newUser: AdminUser = {
        id: payload.sub,
        email: payload.email,
        roles: payload.roles,
      };

      localStorage.setItem("admin_token", newToken);
      localStorage.setItem("admin_user", JSON.stringify(newUser));

      setToken(newToken);
      setUser(newUser);
    } catch (error) {
      console.error("Failed to parse JWT payload", error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    setToken(null);
    setUser(null);
    navigate("/login");
  };

  const isAuthenticated = !!token && !!user;

  // Auto-logout on expiration
  useEffect(() => {
    const interval = setInterval(() => {
      if (!token) return;

      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        if (payload.exp * 1000 < Date.now()) {
          console.warn("JWT expired, logging out");
          logout();
        }
      } catch (err) {
        console.warn("Failed to parse JWT, logging out");
        logout();
      }
    }, 60 * 1000);

    return () => clearInterval(interval);
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export function userHasRole(user: AdminUser | null, role: string): boolean {
  return !!user?.roles?.includes(role);
}
