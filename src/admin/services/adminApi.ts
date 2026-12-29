import { ADMIN_ENDPOINTS } from "../admin.constants";
import { adminSession } from "./adminSession";

import type {
  LoginRequest,
  LoginResponse,
  AdminProfile,
  AdminSession,
  DashboardResponse,
  Enquiry,
  CareerApplication,
  PagedResponse,
  AdminFilter,
  ApiResponse,
  EnquiryStatus,
  ApplicationStatus,
  StatusHistoryEntry,
  AuditLogEntry,
  OrphanScanResponse,
} from "../types/admin.types";

export const ADMIN_SESSION_EXPIRED = "admin-session-expired";
export const ADMIN_SESSION_UPDATED = "admin-session-updated";

export class AdminApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "AdminApiError";
  }
}

let refreshInFlight: Promise<AdminSession | null> | null =
  null;

export function buildAdminSession(
  response: LoginResponse
): AdminSession | null {
  if (
    !response.ok ||
    !response.token ||
    !response.expiresAt ||
    !response.refreshToken ||
    !response.refreshTokenExpiresAt ||
    !response.adminId ||
    !response.fullName ||
    !response.email ||
    response.role !== "Admin"
  ) {
    return null;
  }

  const accessExpiry = Date.parse(response.expiresAt);
  const refreshExpiry = Date.parse(
    response.refreshTokenExpiresAt
  );

  if (
    !Number.isFinite(accessExpiry) ||
    !Number.isFinite(refreshExpiry) ||
    accessExpiry <= Date.now() ||
    refreshExpiry <= Date.now()
  ) {
    return null;
  }

  return {
    token: response.token,
    expiresAt: response.expiresAt,
    refreshToken: response.refreshToken,
    refreshTokenExpiresAt:
      response.refreshTokenExpiresAt,
    user: {
      adminId: response.adminId,
      fullName: response.fullName,
      email: response.email,
      role: response.role,
    },
  };
}

function expireSession(): void {
  adminSession.clear();

  window.dispatchEvent(
    new Event(ADMIN_SESSION_EXPIRED)
  );
}

export async function refreshAdminSession(): Promise<AdminSession | null> {
  if (refreshInFlight) {
    return refreshInFlight;
  }

  const session = adminSession.get();

  if (!session?.refreshToken) {
    expireSession();
    return null;
  }

  refreshInFlight = (async () => {
    try {
      const response = await fetch(
        ADMIN_ENDPOINTS.REFRESH,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            refreshToken: session.refreshToken,
          }),
          cache: "no-store",
        }
      );

      if (!response.ok) {
        return null;
      }

      const data =
        (await response.json()) as LoginResponse;
      const nextSession = buildAdminSession(data);

      if (!nextSession) {
        return null;
      }

      adminSession.save(nextSession);

      window.dispatchEvent(
        new Event(ADMIN_SESSION_UPDATED)
      );

      return nextSession;
    } catch {
      return null;
    } finally {
      refreshInFlight = null;
    }
  })();

  const result = await refreshInFlight;

  if (!result) {
    expireSession();
  }

  return result;
}

async function parseError(
  response: Response
): Promise<AdminApiError> {
  const error = await response.json().catch(() => null);

  const message =
    error?.message ||
    (response.status === 403
      ? "You do not have permission to perform this action."
      : response.status === 429
        ? "Too many requests. Please try again later."
        : "Something went wrong. Please try again.");

  return new AdminApiError(message, response.status);
}

async function request(
  endpoint: string,
  options: RequestInit = {},
  authenticated = true
): Promise<Response> {
  const headers = new Headers(options.headers);

  if (authenticated) {
    let session = adminSession.get();

    if (!session) {
      expireSession();
      throw new AdminApiError(
        "Session expired. Please login again.",
        401
      );
    }

    if (
      Date.parse(session.expiresAt) - Date.now() <=
      60 * 1000
    ) {
      session = await refreshAdminSession();

      if (!session) {
        throw new AdminApiError(
          "Session expired. Please login again.",
          401
        );
      }
    }

    headers.set("Authorization", `Bearer ${session.token}`);
  }

  if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  const originalToken = authenticated
    ? headers.get("Authorization")
    : null;

  const response = await fetch(endpoint, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (response.status === 401 && authenticated) {
    // An old request must not clear a newer login session.
    if (
      adminSession.getToken() !==
      originalToken?.replace("Bearer ", "")
    ) {
      throw new AdminApiError(
        "Session expired. Please login again.",
        401
      );
    }

    const refreshed = await refreshAdminSession();

    if (
      refreshed &&
      refreshed.token !==
        originalToken?.replace("Bearer ", "")
    ) {
      headers.set(
        "Authorization",
        `Bearer ${refreshed.token}`
      );

      const retry = await fetch(endpoint, {
        ...options,
        headers,
        cache: "no-store",
      });

      if (retry.ok) {
        return retry;
      }

      throw await parseError(retry);
    }

    expireSession();

    throw new AdminApiError(
      "Session expired. Please login again.",
      401
    );
  }

  if (!response.ok) {
    throw await parseError(response);
  }

  return response;
}

async function requestJson<T>(
  endpoint: string,
  options: RequestInit = {},
  authenticated = true
): Promise<T> {
  const response = await request(
    endpoint,
    options,
    authenticated
  );

  return response.json() as Promise<T>;
}

function buildQuery(filter: AdminFilter): string {
  const params = new URLSearchParams();

  params.set("pageNumber", String(filter.pageNumber));
  params.set("pageSize", String(filter.pageSize));

  if (filter.search?.trim()) {
    params.set("search", filter.search.trim());
  }

  if (filter.status) {
    params.set("status", filter.status);
  }

  if (filter.isRead !== undefined) {
    params.set("isRead", String(filter.isRead));
  }

  if (filter.fromDate) {
    params.set("fromDate", filter.fromDate);
  }

  if (filter.toDate) {
    params.set("toDate", filter.toDate);
  }

  return params.toString();
}

async function downloadFile(
  endpoint: string,
  fallbackName: string
): Promise<void> {
  const response = await request(endpoint);
  const blob = await response.blob();

  const disposition =
    response.headers.get("content-disposition") || "";
  const match = disposition.match(
    /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i
  );
  const fileName = match
    ? decodeURIComponent(match[1])
    : fallbackName;

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const adminApi = {
  login(data: LoginRequest): Promise<LoginResponse> {
    return requestJson<LoginResponse>(
      ADMIN_ENDPOINTS.LOGIN,
      {
        method: "POST",
        body: JSON.stringify(data),
      },
      false
    );
  },

  async logout(refreshToken?: string): Promise<void> {
    try {
      await request(ADMIN_ENDPOINTS.LOGOUT, {
        method: "POST",
        body: JSON.stringify({
          refreshToken: refreshToken ?? null,
        }),
      });
    } catch {
      // Server-side revocation is best-effort; local session is cleared anyway.
    }
  },

  forgotPassword(email: string): Promise<ApiResponse> {
    return requestJson<ApiResponse>(
      ADMIN_ENDPOINTS.FORGOT_PASSWORD,
      {
        method: "POST",
        body: JSON.stringify({ email }),
      },
      false
    );
  },

  resetPassword(
    token: string,
    newPassword: string
  ): Promise<ApiResponse> {
    return requestJson<ApiResponse>(
      ADMIN_ENDPOINTS.RESET_PASSWORD,
      {
        method: "POST",
        body: JSON.stringify({ token, newPassword }),
      },
      false
    );
  },

  changePassword(
    currentPassword: string,
    newPassword: string
  ): Promise<ApiResponse> {
    return requestJson<ApiResponse>(
      ADMIN_ENDPOINTS.CHANGE_PASSWORD,
      {
        method: "POST",
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      }
    );
  },

  getProfile(): Promise<AdminProfile> {
    return requestJson<AdminProfile>(
      ADMIN_ENDPOINTS.PROFILE
    );
  },

  updateProfile(
    fullName: string
  ): Promise<AdminProfile> {
    return requestJson<AdminProfile>(
      ADMIN_ENDPOINTS.PROFILE,
      {
        method: "PUT",
        body: JSON.stringify({ fullName }),
      }
    );
  },

  getDashboard(): Promise<DashboardResponse> {
    return requestJson<DashboardResponse>(
      ADMIN_ENDPOINTS.DASHBOARD
    );
  },

  getEnquiries(
    filter: AdminFilter,
    signal?: AbortSignal
  ): Promise<PagedResponse<Enquiry>> {
    return requestJson<PagedResponse<Enquiry>>(
      `${ADMIN_ENDPOINTS.ENQUIRIES}?${buildQuery(filter)}`,
      { signal }
    );
  },

  exportEnquiries(
    filter: AdminFilter
  ): Promise<void> {
    return downloadFile(
      `${ADMIN_ENDPOINTS.ENQUIRY_EXPORT}?${buildQuery(filter)}`,
      "logicbridge-enquiries.csv"
    );
  },

  getEnquiry(id: number): Promise<Enquiry> {
    return requestJson<Enquiry>(
      ADMIN_ENDPOINTS.ENQUIRY_DETAILS(id)
    );
  },

  getEnquiryHistory(
    id: number
  ): Promise<StatusHistoryEntry[]> {
    return requestJson<StatusHistoryEntry[]>(
      ADMIN_ENDPOINTS.ENQUIRY_HISTORY(id)
    );
  },

  updateEnquiryStatus(
    id: number,
    status: EnquiryStatus,
    remarks?: string
  ): Promise<ApiResponse> {
    return requestJson<ApiResponse>(
      ADMIN_ENDPOINTS.ENQUIRY_STATUS(id),
      {
        method: "PATCH",
        body: JSON.stringify({ status, remarks }),
      }
    );
  },

  updateEnquiryRead(
    id: number,
    isRead: boolean
  ): Promise<ApiResponse> {
    return requestJson<ApiResponse>(
      ADMIN_ENDPOINTS.ENQUIRY_READ(id),
      {
        method: "PATCH",
        body: JSON.stringify({ isRead }),
      }
    );
  },

  getApplications(
    filter: AdminFilter,
    signal?: AbortSignal
  ): Promise<PagedResponse<CareerApplication>> {
    return requestJson<PagedResponse<CareerApplication>>(
      `${ADMIN_ENDPOINTS.APPLICATIONS}?${buildQuery(filter)}`,
      { signal }
    );
  },

  exportApplications(
    filter: AdminFilter
  ): Promise<void> {
    return downloadFile(
      `${ADMIN_ENDPOINTS.APPLICATION_EXPORT}?${buildQuery(filter)}`,
      "logicbridge-applications.csv"
    );
  },

  getApplication(
    id: number
  ): Promise<CareerApplication> {
    return requestJson<CareerApplication>(
      ADMIN_ENDPOINTS.APPLICATION_DETAILS(id)
    );
  },

  getApplicationHistory(
    id: number
  ): Promise<StatusHistoryEntry[]> {
    return requestJson<StatusHistoryEntry[]>(
      ADMIN_ENDPOINTS.APPLICATION_HISTORY(id)
    );
  },

  updateApplicationStatus(
    id: number,
    status: ApplicationStatus,
    remarks?: string
  ): Promise<ApiResponse> {
    return requestJson<ApiResponse>(
      ADMIN_ENDPOINTS.APPLICATION_STATUS(id),
      {
        method: "PATCH",
        body: JSON.stringify({ status, remarks }),
      }
    );
  },

  updateApplicationRead(
    id: number,
    isRead: boolean
  ): Promise<ApiResponse> {
    return requestJson<ApiResponse>(
      ADMIN_ENDPOINTS.APPLICATION_READ(id),
      {
        method: "PATCH",
        body: JSON.stringify({ isRead }),
      }
    );
  },

  async downloadResume(
    id: number,
    fileName: string
  ): Promise<void> {
    return downloadFile(
      ADMIN_ENDPOINTS.RESUME_DOWNLOAD(id),
      fileName.split(/[\\/]/).pop() || "Resume"
    );
  },

  async previewResume(id: number): Promise<string> {
    const response = await request(
      `${ADMIN_ENDPOINTS.RESUME_DOWNLOAD(id)}?preview=true`
    );

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  },

  getAuditLogs(
    filter: AdminFilter,
    signal?: AbortSignal
  ): Promise<PagedResponse<AuditLogEntry>> {
    return requestJson<PagedResponse<AuditLogEntry>>(
      `${ADMIN_ENDPOINTS.AUDIT_LOGS}?${buildQuery(filter)}`,
      { signal }
    );
  },

  scanOrphanFiles(): Promise<OrphanScanResponse> {
    return requestJson<OrphanScanResponse>(
      ADMIN_ENDPOINTS.STORAGE_ORPHANS
    );
  },

  deleteOrphanFiles(): Promise<OrphanScanResponse> {
    return requestJson<OrphanScanResponse>(
      ADMIN_ENDPOINTS.STORAGE_ORPHANS,
      { method: "DELETE" }
    );
  },
};
