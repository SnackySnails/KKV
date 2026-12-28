import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { authApi } from "./auth.api";
import type { TokenResponse, User } from "./auth.types";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: TokenResponse) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("access_token"),
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    async function hydrateUser() {
      const savedToken = localStorage.getItem("access_token");

      if (!savedToken) {
        if (isActive) {
          setUser(null);
          setIsLoading(false);
        }
        return;
      }

      try {
        const userData = await authApi.getMe();
        if (isActive) {
          setToken(savedToken);
          setUser(userData);
        }
      } catch (error) {
        console.error("Failed to hydrate user:", error);
        localStorage.removeItem("access_token");
        if (isActive) {
          setToken(null);
          setUser(null);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    hydrateUser();

    function handleStorage(event: StorageEvent) {
      if (event.key === "access_token") {
        hydrateUser();
      }
    }

    window.addEventListener("storage", handleStorage);

    return () => {
      isActive = false;
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem("access_token");
    setToken(null);
    setUser(null);
  }, []);

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const login = useCallback(
    async (data: TokenResponse) => {
      const tokenValue = data.access_token;
      localStorage.setItem("access_token", tokenValue);
      setToken(tokenValue);

      try {
        const userData = await authApi.getMe();
        setUser(userData);
      } catch (error) {
        clearSession();
        throw error;
      }
    },
    [clearSession],
  );

  const isAuthenticated = Boolean(token) && Boolean(user);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated,
      login,
      logout,
    }),
    [user, token, isLoading, isAuthenticated, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
}
