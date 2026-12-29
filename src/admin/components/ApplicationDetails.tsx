import { useState } from "react";
import {
  BriefcaseBusiness,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  FileText,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Save,
} from "lucide-react";

import type {
  CareerApplication,
  ApplicationStatus,
  StatusHistoryEntry,
} from "../types/admin.types";

import { APPLICATION_STATUSES } from "../admin.constants";
import { formatAdminDateTime } from "../utils/adminDate";

import StatusBadge from "./StatusBadge";
import AdminStatusSelect from "./AdminStatusSelect";
import AdminStatusHistory from "./AdminStatusHistory";

interface ApplicationDetailsProps {
  application: CareerApplication;
  isUpdating: boolean;
  isDownloading: boolean;
  onStatusChange: (status: ApplicationStatus, remarks: string) => void;
  onDownload: () => void;
  onPreview: () => void;
  onToggleRead: () => void;
  history: StatusHistoryEntry[];
  isHistoryLoading: boolean;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}

function DetailItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value?: string | number | null;
  href?: string;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5">
      <Icon size={16} className="shrink-0 text-slate-500" />
      <div className="min-w-0">
        <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        {value == null || value === "" ? (
          <p className="m-0 text-sm font-semibold text-slate-400">
            Not provided
          </p>
        ) : href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="m-0 flex items-center gap-1 break-all text-sm font-semibold text-blue-700 hover:underline"
          >
            {value}
            <ExternalLink size={12} className="shrink-0" />
          </a>
        ) : (
          <p className="m-0 break-words text-sm font-semibold text-slate-900">
            {value}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ApplicationDetails({
  application,
  isUpdating,
  isDownloading,
  onStatusChange,
  onDownload,
  onPreview,
  onToggleRead,
  history,
  isHistoryLoading,
}: ApplicationDetailsProps) {
  const [remarks, setRemarks] = useState(application.remarks ?? "");

  return (
    <div className="space-y-6">
      {/* Candidate Header Card */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#f6f9fd] p-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071d38] to-violet-600 text-sm font-extrabold text-[#9ee034] shadow-sm">
            {getInitials(application.candidate)}
          </div>
          <div className="min-w-0">
            <h3 className="m-0 truncate text-base font-extrabold text-[#071d38]">
              {application.candidate}
            </h3>
            <p className="m-0 flex items-center gap-1.5 truncate text-xs font-medium text-slate-500">
              <BriefcaseBusiness size={13} />
              {application.role}
            </p>
          </div>
        </div>

        <StatusBadge status={application.status} />
      </div>

      {/* Candidate Contact & Professional Details */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <DetailItem
          icon={Mail}
          label="Email Address"
          value={application.email}
        />
        <DetailItem
          icon={Phone}
          label="Mobile Number"
          value={application.phone}
        />
        <DetailItem
          icon={BriefcaseBusiness}
          label="Experience"
          value={
            application.experienceYears == null
              ? null
              : `${application.experienceYears} year${
                  application.experienceYears === 1 ? "" : "s"
                }`
          }
        />
        <DetailItem
          icon={MapPin}
          label="Current Location"
          value={application.currentLocation}
        />
        <DetailItem
          icon={Calendar}
          label="Notice Period"
          value={application.noticePeriod}
        />
        <DetailItem
          icon={ExternalLink}
          label="Portfolio / LinkedIn"
          value={application.portfolioUrl}
          href={application.portfolioUrl ?? undefined}
        />
        <DetailItem
          icon={Calendar}
          label="Applied At"
          value={formatAdminDateTime(application.createdAt)}
        />
        <DetailItem
          icon={Calendar}
          label="Last Updated"
          value={formatAdminDateTime(application.updatedAt)}
        />
      </div>

      {/* Resume Section */}
      <div>
        <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          Candidate Resume
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#f6f9fd] p-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <FileText size={22} />
            </div>

            <div className="min-w-0">
              <p className="m-0 break-all text-sm font-bold text-[#071d38]">
                {application.resumeFileName}
              </p>
              <p className="m-0 mt-0.5 text-xs text-slate-500">
                Uploaded candidate resume
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {application.resumeFileName
              .toLowerCase()
              .endsWith(".pdf") && (
              <button
                type="button"
                disabled={isDownloading}
                onClick={onPreview}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
              >
                <Eye size={15} />
                Preview
              </button>
            )}

            <button
              type="button"
              disabled={isDownloading}
              onClick={onDownload}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#071d38] to-[#1656d9] px-4 text-sm font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-50 cursor-pointer"
            >
              {isDownloading ? (
                <LoaderCircle size={16} className="animate-spin" />
              ) : (
                <Download size={16} className="text-[#9ee034]" />
              )}
              {isDownloading ? "Downloading..." : "Download"}
            </button>
          </div>
        </div>
      </div>

      {/* Remarks */}
      <div className="border-t border-slate-200 pt-5">
        <label
          htmlFor="application-remarks"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
        >
          Recruitment Remarks
        </label>
        <textarea
          id="application-remarks"
          rows={3}
          maxLength={2000}
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          placeholder="Add interview feedback or hiring notes..."
          disabled={isUpdating}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 disabled:opacity-60"
        />
      </div>

      {/* Status Section */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
        <div>
          <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Update Status
          </p>
          <AdminStatusSelect
            value={application.status}
            statuses={APPLICATION_STATUSES}
            disabled={isUpdating}
            onChange={(status) => onStatusChange(status, remarks)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isUpdating}
            onClick={onToggleRead}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
          >
            Mark as {application.isRead ? "Unread" : "Read"}
          </button>

          <button
            type="button"
            disabled={
              isUpdating ||
              remarks.trim() === (application.remarks ?? "").trim()
            }
            onClick={() =>
              onStatusChange(application.status, remarks)
            }
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3.5 text-xs font-bold text-blue-700 transition hover:bg-blue-100 disabled:opacity-50 cursor-pointer"
          >
            <Save size={15} />
            Save Remarks
          </button>
        </div>
      </div>

      <AdminStatusHistory
        entries={history}
        isLoading={isHistoryLoading}
      />
    </div>
  );
}
