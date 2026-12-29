import type { AdminSession } from "../types/admin.types";
import { ADMIN_ROLE } from "../admin.constants";

const STORAGE_KEY = "logicbridge_admin_session";

const ACCESS_TOKEN_REFRESH_MARGIN_MS = 60 * 1000;

let currentSession: AdminSession | null = null;

function isValidSession(value: unknown): value is AdminSession {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<AdminSession>;

  if (
    typeof candidate.token !== "string" ||
    !candidate.token ||
    typeof candidate.expiresAt !== "string" ||
    typeof candidate.refreshToken !== "string" ||
    !candidate.refreshToken ||
    typeof candidate.refreshTokenExpiresAt !== "string" ||
    !candidate.user ||
    typeof candidate.user !== "object"
  ) {
    return false;
  }

  const accessExpiry = Date.parse(candidate.expiresAt);
  const refreshExpiry = Date.parse(
    candidate.refreshTokenExpiresAt
  );

  if (
    !Number.isFinite(accessExpiry) ||
    !Number.isFinite(refreshExpiry) ||
    refreshExpiry <= Date.now() ||
    candidate.user.role !== ADMIN_ROLE
  ) {
    return false;
  }

  return true;
}

function readFromStorage(): AdminSession | null {
  if (typeof window === "undefined") {
    return currentSession;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);

    if (!isValidSession(parsed)) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return parsed;
  } catch {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    return null;
  }
}

export const ADMIN_SESSION_STORAGE_KEY = STORAGE_KEY;

export const adminSession = {
  save(session: AdminSession): void {
    currentSession = session;

    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(session)
        );
      } catch {
        // Fallback to in-memory session if storage is blocked
      }
    }
  },

  get(): AdminSession | null {
    if (currentSession && !isValidSession(currentSession)) {
      this.clear();
      return null;
    }

    if (!currentSession) {
      currentSession = readFromStorage();
    }

    return currentSession;
  },

  reload(): AdminSession | null {
    currentSession = readFromStorage();
    return currentSession;
  },

  getToken(): string | null {
    return this.get()?.token ?? null;
  },

  getRefreshToken(): string | null {
    return this.get()?.refreshToken ?? null;
  },

  isAccessTokenExpiringSoon(
    marginMs = ACCESS_TOKEN_REFRESH_MARGIN_MS
  ): boolean {
    const session = this.get();

    if (!session) {
      return false;
    }

    return (
      Date.parse(session.expiresAt) - Date.now() <=
      marginMs
    );
  },

  clear(): void {
    currentSession = null;

    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage access errors
      }
    }
  },

  isAuthenticated(): boolean {
    return this.get() !== null;
  },
};
