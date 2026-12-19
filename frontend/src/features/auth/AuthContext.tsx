import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import type { TokenResponse, User } from "./auth.types";
import { authApi } from "./auth.api";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: () => boolean;
  login: (data: TokenResponse) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("access_token"),
  );

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function hydrateUser() {
      const savedToken = localStorage.getItem("access_token");
      if (!savedToken) {
        if (active) {
          setUser(null);
          setIsLoading(false);
        }
        return;
      }

      try {
        const userData = await authApi.getMe();
        if (active) {
          setToken(savedToken);
          setUser(userData);
        }
      } catch {
        localStorage.removeItem("access_token");
        if (active) {
          setToken(null);
          setUser(null);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    hydrateUser();
    return () => {
      active = false;
    };
  }, []);

  async function login(data: TokenResponse) {
    const tokenValue = data.access_token;
    localStorage.setItem("access_token", tokenValue);
    setToken(tokenValue);

    try {
      const userData = await authApi.getMe();
      setUser(userData);
      navigate("/");
    } catch (err) {
      localStorage.removeItem("access_token");
      setToken(null);
      setUser(null);
      throw err;
    }
  }

  function logout() {
    setUser(null);
    setToken(null);
    localStorage.removeItem("access_token");
    navigate("/login");
  }

  function isAuthenticated(): boolean {
    return token != null && user != null;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}
