import { create } from "zustand";
import { useEffect, useCallback } from "react";
import { useLocation } from "wouter";

interface UserInfo {
  id: number;
  email: string;
  name: string;
  plan: string;
  usageThisMonth: number;
}

export type { UserInfo };

interface AuthState {
  token: string | null;
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuth: (token: string, user: UserInfo) => void;
  setUser: (user: UserInfo) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: typeof window !== "undefined" ? localStorage.getItem("freelanceai_token") : null,
  user: null,
  isAuthenticated: !!(typeof window !== "undefined" && localStorage.getItem("freelanceai_token")),
  isLoading: true,
  setAuth: (token, user) => {
    localStorage.setItem("freelanceai_token", token);
    set({ token, user, isAuthenticated: true, isLoading: false });
  },
  setUser: (user) => set({ user, isLoading: false }),
  logout: () => {
    localStorage.removeItem("freelanceai_token");
    set({ token: null, user: null, isAuthenticated: false, isLoading: false });
  },
}));

// Helper to get auth headers for generic fetch calls
export const getAuthHeaders = () => {
  const token = localStorage.getItem("freelanceai_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export function useRequireAuth() {
  const [, setLocation] = useLocation();
  const { isAuthenticated, isLoading, logout } = useAuthStore();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, isLoading, setLocation]);

  return { isAuthenticated, isLoading };
}

// Custom wrapper to fetch me using raw fetch to handle token injection reliably
export function useInitAuth() {
  const { token, setUser, logout } = useAuthStore();

  const init = useCallback(async () => {
    if (!token) {
      useAuthStore.setState({ isLoading: false });
      return;
    }

    try {
      const res = await fetch("/api/auth/me", {
        headers: getAuthHeaders(),
      });
      
      if (!res.ok) throw new Error("Invalid session");
      
      const data = await res.json();
      setUser(data.user);
    } catch (error) {
      logout();
    }
  }, [token, setUser, logout]);

  useEffect(() => {
    init();
  }, [init]);
}
