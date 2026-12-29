import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import type { ReactNode } from "react";

import type {
  AdminSession,
  AdminUser,
  LoginRequest,
} from "../types/admin.types";

import {
  adminApi,
  buildAdminSession,
  refreshAdminSession,
  ADMIN_SESSION_EXPIRED,
  ADMIN_SESSION_UPDATED,
} from "../services/adminApi";

import {
  adminSession,
  ADMIN_SESSION_STORAGE_KEY,
} from "../services/adminSession";

interface AdminAuthContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  login: (data: LoginRequest) => Promise<void>;
  logout: () => void;
  updateUser: (fullName: string) => void;
}

const AdminAuthContext =
  createContext<AdminAuthContextType | undefined>(
    undefined
  );

export function AdminAuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [session, setSession] =
    useState<AdminSession | null>(() =>
      adminSession.get()
    );

  const logout = useCallback(() => {
    const existing = adminSession.get();

    adminSession.clear();
    setSession(null);

    if (existing?.refreshToken) {
      void adminApi.logout(existing.refreshToken);
    }
  }, []);

  const login = useCallback(
    async (data: LoginRequest) => {
      const response = await adminApi.login(data);
      const newSession = buildAdminSession(response);

      if (!newSession) {
        throw new Error(
          response.message || "Invalid login response."
        );
      }

      adminSession.save(newSession);
      setSession(newSession);
    },
    []
  );

  const updateUser = useCallback((fullName: string) => {
    const current = adminSession.get();

    if (!current) {
      return;
    }

    const next: AdminSession = {
      ...current,
      user: {
        ...current.user,
        fullName,
      },
    };

    adminSession.save(next);
    setSession(next);
  }, []);

  useEffect(() => {
    const handleSessionUpdated = () =>
      setSession(adminSession.get());

    const handleStorage = (event: StorageEvent) => {
      if (
        event.key !== null &&
        event.key !== ADMIN_SESSION_STORAGE_KEY
      ) {
        return;
      }

      setSession(adminSession.reload());
    };

    window.addEventListener(
      ADMIN_SESSION_EXPIRED,
      logout
    );
    window.addEventListener(
      ADMIN_SESSION_UPDATED,
      handleSessionUpdated
    );
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener(
        ADMIN_SESSION_EXPIRED,
        logout
      );
      window.removeEventListener(
        ADMIN_SESSION_UPDATED,
        handleSessionUpdated
      );
      window.removeEventListener("storage", handleStorage);
    };
  }, [logout]);

  useEffect(() => {
    if (!session) {
      return;
    }

    const refreshExpiry = Date.parse(
      session.refreshTokenExpiresAt
    );
    const accessExpiry = Date.parse(session.expiresAt);
    const refreshAt = Math.max(
      0,
      Math.min(accessExpiry - 60 * 1000, refreshExpiry - 60 * 1000) -
        Date.now()
    );

    const timer = window.setTimeout(() => {
      void refreshAdminSession().catch(logout);
    }, refreshAt);

    const expiryTimer = window.setTimeout(
      logout,
      Math.max(0, refreshExpiry - Date.now())
    );

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(expiryTimer);
    };
  }, [session, logout]);

  return (
    <AdminAuthContext.Provider
      value={{
        user: session?.user ?? null,
        isAuthenticated: session !== null,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextType {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error(
      "useAdminAuth must be used within AdminAuthProvider."
    );
  }

  return context;
}
