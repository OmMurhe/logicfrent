import type {
  EnquiryStatus,
  ApplicationStatus,
} from "./types/admin.types";

export const ADMIN_ROUTES = {
  LOGIN: "/admin/login",
  FORGOT_PASSWORD: "/admin/forgot-password",
  RESET_PASSWORD: "/admin/reset-password",
  DASHBOARD: "/admin/dashboard",
  ENQUIRIES: "/admin/enquiries",
  APPLICATIONS: "/admin/applications",
  AUDIT_LOGS: "/admin/audit-logs",
  STORAGE: "/admin/storage",
  PROFILE: "/admin/profile",
} as const;

export const ADMIN_ENDPOINTS = {
  LOGIN: "/api/auth/login",
  REFRESH: "/api/auth/refresh",
  LOGOUT: "/api/auth/logout",
  FORGOT_PASSWORD: "/api/auth/forgot-password",
  RESET_PASSWORD: "/api/auth/reset-password",
  CHANGE_PASSWORD: "/api/auth/change-password",
  PROFILE: "/api/auth/profile",

  DASHBOARD: "/api/admin/dashboard",

  ENQUIRIES: "/api/admin/enquiries",
  ENQUIRY_EXPORT: "/api/admin/enquiries/export",
  ENQUIRY_DETAILS: (id: number) =>
    `/api/admin/enquiries/${id}`,
  ENQUIRY_STATUS: (id: number) =>
    `/api/admin/enquiries/${id}/status`,
  ENQUIRY_READ: (id: number) =>
    `/api/admin/enquiries/${id}/read`,
  ENQUIRY_HISTORY: (id: number) =>
    `/api/admin/enquiries/${id}/history`,

  APPLICATIONS: "/api/admin/applications",
  APPLICATION_EXPORT: "/api/admin/applications/export",
  APPLICATION_DETAILS: (id: number) =>
    `/api/admin/applications/${id}`,
  APPLICATION_STATUS: (id: number) =>
    `/api/admin/applications/${id}/status`,
  APPLICATION_READ: (id: number) =>
    `/api/admin/applications/${id}/read`,
  APPLICATION_HISTORY: (id: number) =>
    `/api/admin/applications/${id}/history`,

  RESUME_DOWNLOAD: (id: number) =>
    `/api/admin/applications/${id}/resume`,

  AUDIT_LOGS: "/api/admin/audit-logs",
  STORAGE_ORPHANS: "/api/admin/storage/orphans",
} as const;

export const ADMIN_ROLE = "Admin";

export const DEFAULT_PAGE_SIZE = 10;

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

export const ENQUIRY_STATUSES: EnquiryStatus[] = [
  "New",
  "InProgress",
  "Completed",
];

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  "New",
  "UnderReview",
  "Shortlisted",
  "Rejected",
  "Selected",
];

export const STATUS_LABELS: Record<string, string> = {
  New: "New",
  InProgress: "In Progress",
  Completed: "Completed",
  UnderReview: "Under Review",
  Shortlisted: "Shortlisted",
  Rejected: "Rejected",
  Selected: "Selected",
};
