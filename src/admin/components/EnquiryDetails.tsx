import { useState } from "react";
import { Building2, Calendar, Check, Copy, Mail, Reply } from "lucide-react";

import type {
  Enquiry,
  EnquiryStatus,
  StatusHistoryEntry,
} from "../types/admin.types";
import { ENQUIRY_STATUSES } from "../admin.constants";
import { formatAdminDateTime } from "../utils/adminDate";

import StatusBadge from "./StatusBadge";
import AdminStatusSelect from "./AdminStatusSelect";
import AdminStatusHistory from "./AdminStatusHistory";

interface EnquiryDetailsProps {
  enquiry: Enquiry;
  isUpdating: boolean;
  onStatusChange: (status: EnquiryStatus, remarks: string) => void;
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

export default function EnquiryDetails({
  enquiry,
  isUpdating,
  onStatusChange,
  onToggleRead,
  history,
  isHistoryLoading,
}: EnquiryDetailsProps) {
  const [copied, setCopied] = useState(false);
  const [remarks, setRemarks] = useState(enquiry.remarks ?? "");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(enquiry.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Safe fallback
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Profile Card */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#f6f9fd] p-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071d38] to-[#1656d9] text-sm font-extrabold text-[#9ee034] shadow-sm">
            {getInitials(enquiry.name)}
          </div>
          <div className="min-w-0">
            <h3 className="m-0 truncate text-base font-extrabold text-[#071d38]">
              {enquiry.name}
            </h3>
            <p className="m-0 truncate text-xs font-medium text-slate-500">
              {enquiry.service}
            </p>
          </div>
        </div>

        <StatusBadge status={enquiry.status} />
      </div>

      {/* Contact Info Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Mail size={16} className="shrink-0 text-blue-600" />
            <div className="min-w-0">
              <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Email Address
              </p>
              <p className="m-0 truncate text-sm font-semibold text-slate-900">
                {enquiry.email}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            aria-label="Copy email"
            className="shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600 cursor-pointer"
          >
            {copied ? (
              <Check size={15} className="text-emerald-600" />
            ) : (
              <Copy size={15} />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5">
          <Building2 size={16} className="shrink-0 text-emerald-600" />
          <div className="min-w-0">
            <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Company
            </p>
            <p className="m-0 truncate text-sm font-semibold text-slate-900">
              {enquiry.company || "Not provided"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5">
          <Calendar size={16} className="shrink-0 text-slate-500" />
          <div>
            <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Received At
            </p>
            <p className="m-0 text-sm font-semibold text-slate-900">
              {formatAdminDateTime(enquiry.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5">
          <Calendar size={16} className="shrink-0 text-slate-500" />
          <div>
            <p className="m-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Last Updated
            </p>
            <p className="m-0 text-sm font-semibold text-slate-900">
              {formatAdminDateTime(enquiry.updatedAt)}
            </p>
          </div>
        </div>
      </div>

      {/* Message Body */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          Project Message
        </p>
        <div className="whitespace-pre-wrap break-words rounded-2xl border border-slate-200 bg-[#f6f9fd] p-4 text-sm leading-relaxed text-slate-700">
          {enquiry.message}
        </div>
      </div>

      {/* Remarks + Status */}
      <div className="border-t border-slate-200 pt-5">
        <label
          htmlFor="enquiry-remarks"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500"
        >
          Internal Remarks
        </label>
        <textarea
          id="enquiry-remarks"
          rows={3}
          maxLength={2000}
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          placeholder="Add notes for your team..."
          disabled={isUpdating}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 disabled:opacity-60"
        />
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-slate-200 pt-5">
        <div>
          <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            Update Status
          </p>
          <AdminStatusSelect
            value={enquiry.status}
            statuses={ENQUIRY_STATUSES}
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
            Mark as {enquiry.isRead ? "Unread" : "Read"}
          </button>

          <button
            type="button"
            disabled={
              isUpdating ||
              remarks.trim() === (enquiry.remarks ?? "").trim()
            }
            onClick={() =>
              onStatusChange(enquiry.status, remarks)
            }
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3.5 text-xs font-bold text-blue-700 transition hover:bg-blue-100 disabled:opacity-50 cursor-pointer"
          >
            Save Remarks
          </button>

          <a
            href={`mailto:${enquiry.email}?subject=${encodeURIComponent(
              `Re: ${enquiry.service} Enquiry — LogicBridge`
            )}`}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[#071d38] to-[#1656d9] px-4 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
          >
            <Reply size={16} className="text-[#9ee034]" />
            Reply via Email
          </a>
        </div>
      </div>

      <AdminStatusHistory
        entries={history}
        isLoading={isHistoryLoading}
      />
    </div>
  );
}
