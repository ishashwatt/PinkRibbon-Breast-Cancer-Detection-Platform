import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { apiRequest, queryClient, TOKEN_STORAGE_KEY } from "@/lib/queryClient";
import { clearGuestSessionIds, getGuestSessionIds } from "@/lib/guestSessions";
import type { AuthResponse, User } from "@/types/analysis";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(!!localStorage.getItem(TOKEN_STORAGE_KEY));

  useEffect(() => {
    if (!token) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    apiRequest("GET", "/api/auth/me")
      .then((res) => res.json())
      .then((profile: User) => {
        if (!cancelled) setUser(profile);
      })
      .catch(() => {
        if (!cancelled) {
          localStorage.removeItem(TOKEN_STORAGE_KEY);
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleAuthSuccess = (data: AuthResponse) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
    setToken(data.token);
    setUser(data.user);
    queryClient.invalidateQueries({ queryKey: ["/api/history"] });
  };

  const login = async (email: string, password: string) => {
    const guestSessionIds = getGuestSessionIds();
    const res = await apiRequest("POST", "/api/auth/login", { email, password, guestSessionIds });
    const data: AuthResponse = await res.json();
    clearGuestSessionIds();
    handleAuthSuccess(data);
  };

  const register = async (name: string, email: string, password: string) => {
    const guestSessionIds = getGuestSessionIds();
    const res = await apiRequest("POST", "/api/auth/register", { name, email, password, guestSessionIds });
    const data: AuthResponse = await res.json();
    clearGuestSessionIds();
    handleAuthSuccess(data);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
    queryClient.clear();
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
