export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  ok: boolean;
  message: string;
  token: string | null;
  expiresAt: string | null;
  refreshToken: string | null;
  refreshTokenExpiresAt: string | null;
  adminId: number | null;
  fullName: string | null;
  email: string | null;
  role: string | null;
  lastLoginAt: string | null;
}

export interface AdminUser {
  adminId: number;
  fullName: string;
  email: string;
  role: string;
}

export interface AdminProfile extends AdminUser {
  createdAt: string;
  lastLoginAt: string | null;
}

export interface AdminSession {
  user: AdminUser;
  token: string;
  expiresAt: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
}

export interface ApiResponse {
  ok: boolean;
  message: string;
}

export type EnquiryStatus =
  | "New"
  | "InProgress"
  | "Completed";

export type ApplicationStatus =
  | "New"
  | "UnderReview"
  | "Shortlisted"
  | "Rejected"
  | "Selected";

export interface DailyTrendPoint {
  date: string;
  enquiries: number;
  applications: number;
}

export interface DashboardResponse {
  totalEnquiries: number;
  newEnquiries: number;
  inProgressEnquiries: number;
  completedEnquiries: number;
  unreadEnquiries: number;

  totalApplications: number;
  newApplications: number;
  underReviewApplications: number;
  shortlistedApplications: number;
  rejectedApplications: number;
  selectedApplications: number;
  unreadApplications: number;

  todayEnquiries: number;
  todayApplications: number;

  recentEnquiries: Enquiry[];
  recentApplications: CareerApplication[];
  dailyTrends: DailyTrendPoint[];
}

export interface Enquiry {
  id: number;
  name: string;
  email: string;
  company: string | null;
  service: string;
  message: string;
  remarks: string | null;
  isRead: boolean;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string | null;
}

export interface CareerApplication {
  id: number;
  role: string;
  candidate: string;
  email: string | null;
  phone: string | null;
  experienceYears: number | null;
  currentLocation: string | null;
  noticePeriod: string | null;
  portfolioUrl: string | null;
  remarks: string | null;
  resumeFileName: string;
  isRead: boolean;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string | null;
}

export interface StatusHistoryEntry {
  id: number;
  entityType: string;
  entityId: number;
  oldStatus: string;
  newStatus: string;
  remarks: string | null;
  changedByAdminId: number | null;
  changedByEmail: string | null;
  createdAt: string;
}

export interface AuditLogEntry {
  id: number;
  adminUserId: number | null;
  adminEmail: string | null;
  action: string;
  entityType: string;
  entityId: number | null;
  details: string | null;
  createdAt: string;
}

export interface OrphanScanResponse {
  totalFilesOnDisk: number;
  referencedFiles: number;
  orphanFiles: string[];
  deletedCount: number;
}

export interface PagedResponse<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface AdminFilter {
  pageNumber: number;
  pageSize: number;
  search?: string;
  status?: string;
  isRead?: boolean;
  fromDate?: string;
  toDate?: string;
}
