import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  RefreshCw,
  X,
} from "lucide-react";

import { adminApi } from "../services/adminApi";
import { APPLICATION_STATUSES } from "../admin.constants";
import { useAdminList } from "../hooks/useAdminList";
import { formatAdminDateTime } from "../utils/adminDate";

import type {
  CareerApplication,
  ApplicationStatus,
  StatusHistoryEntry,
} from "../types/admin.types";

import AdminDataTable from "../components/AdminDataTable";
import type { TableColumn } from "../components/AdminDataTable";
import AdminFilters from "../components/AdminFilters";
import AdminPagination from "../components/AdminPagination";
import AdminLoader from "../components/AdminLoader";
import AdminError from "../components/AdminError";
import AdminModal from "../components/AdminModal";
import StatusBadge from "../components/StatusBadge";
import ApplicationDetails from "../components/ApplicationDetails";

export default function AdminApplicationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    filter,
    setFilter,
    data,
    isLoading,
    invalidDateRange,
    error,
    refresh,
    changePage,
    changePageSize,
  } = useAdminList(adminApi.getApplications);

  const [selectedApplication, setSelectedApplication] =
    useState<CareerApplication | null>(null);
  const [history, setHistory] = useState<StatusHistoryEntry[]>([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [detailsError, setDetailsError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const detailsRequestId = useRef(0);
  const updatingRef = useRef(false);
  const downloadingRef = useRef(false);
  const previewDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    return () => {
      detailsRequestId.current++;
    };
  }, []);

  const deepLinkId = Number(searchParams.get("id"));

  useEffect(() => {
    if (Number.isInteger(deepLinkId) && deepLinkId > 0) {
      void openApplication(deepLinkId);
      setSearchParams({}, { replace: true });
    }
    // Open only once when navigating in with an id parameter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deepLinkId]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  useEffect(() => {
    const dialog = previewDialogRef.current;
    if (!previewUrl) {
      if (dialog?.open) {
        dialog.close();
      }
      return;
    }

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [previewUrl]);

  function clearPreview() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  }

  async function loadHistory(id: number, requestId: number) {
    setIsHistoryLoading(true);

    try {
      const entries = await adminApi.getApplicationHistory(id);
      if (requestId === detailsRequestId.current) {
        setHistory(entries);
      }
    } catch {
      if (requestId === detailsRequestId.current) {
        setHistory([]);
      }
    } finally {
      if (requestId === detailsRequestId.current) {
        setIsHistoryLoading(false);
      }
    }
  }

  async function openApplication(id: number) {
    if (updatingRef.current || downloadingRef.current) return;

    const requestId = ++detailsRequestId.current;
    clearPreview();
    setIsModalOpen(true);
    setSelectedApplication(null);
    setHistory([]);
    setDetailsError("");
    setSuccessMessage("");
    setIsDetailsLoading(true);

    try {
      const response = await adminApi.getApplication(id);
      if (requestId !== detailsRequestId.current) return;
      setSelectedApplication(response);
      refresh();
      void loadHistory(id, requestId);
    } catch (err) {
      if (requestId !== detailsRequestId.current) return;
      setDetailsError(
        err instanceof Error
          ? err.message
          : "Unable to load application details."
      );
    } finally {
      if (requestId === detailsRequestId.current) {
        setIsDetailsLoading(false);
      }
    }
  }

  function closeApplication() {
    if (updatingRef.current || downloadingRef.current) return;
    detailsRequestId.current++;
    clearPreview();
    setIsModalOpen(false);
    setSelectedApplication(null);
    setDetailsError("");
    setSuccessMessage("");
    refresh();
  }

  async function updateStatus(
    status: ApplicationStatus,
    remarks: string
  ) {
    if (!selectedApplication || updatingRef.current) {
      return;
    }

    const applicationId = selectedApplication.id;
    const requestId = detailsRequestId.current;
    updatingRef.current = true;

    setIsUpdating(true);
    setDetailsError("");
    setSuccessMessage("");

    try {
      const response = await adminApi.updateApplicationStatus(
        applicationId,
        status,
        remarks
      );
      if (!response.ok) throw new Error(response.message);
      if (requestId !== detailsRequestId.current) return;

      setSelectedApplication((prev) =>
        prev ? { ...prev, status, remarks } : prev
      );
      setSuccessMessage(response.message);
      refresh();

      const [updatedApplication, updatedHistory] = await Promise.all([
        adminApi.getApplication(applicationId),
        adminApi.getApplicationHistory(applicationId),
      ]);

      if (requestId === detailsRequestId.current) {
        setSelectedApplication(updatedApplication);
        setHistory(updatedHistory);
      }
    } catch (err) {
      if (requestId === detailsRequestId.current) {
        setDetailsError(
          err instanceof Error
            ? err.message
            : "Unable to update application status."
        );
      }
    } finally {
      updatingRef.current = false;
      if (requestId === detailsRequestId.current) {
        setIsUpdating(false);
      }
    }
  }

  async function toggleRead() {
    if (!selectedApplication || updatingRef.current) return;

    const applicationId = selectedApplication.id;
    const requestId = detailsRequestId.current;
    updatingRef.current = true;
    setIsUpdating(true);
    setDetailsError("");

    try {
      const nextRead = !selectedApplication.isRead;
      const response = await adminApi.updateApplicationRead(
        applicationId,
        nextRead
      );

      if (requestId === detailsRequestId.current) {
        setSelectedApplication((prev) =>
          prev ? { ...prev, isRead: nextRead } : prev
        );
        setSuccessMessage(response.message);
        refresh();
      }
    } catch (err) {
      if (requestId === detailsRequestId.current) {
        setDetailsError(
          err instanceof Error
            ? err.message
            : "Unable to update read status."
        );
      }
    } finally {
      updatingRef.current = false;
      if (requestId === detailsRequestId.current) {
        setIsUpdating(false);
      }
    }
  }

  async function previewResume() {
    if (!selectedApplication || downloadingRef.current) return;

    const requestId = detailsRequestId.current;
    downloadingRef.current = true;
    setIsDownloading(true);
    setDetailsError("");

    try {
      const url = await adminApi.previewResume(
        selectedApplication.id
      );

      if (requestId === detailsRequestId.current) {
        clearPreview();
        setPreviewUrl(url);
      } else {
        URL.revokeObjectURL(url);
      }
    } catch (err) {
      if (requestId === detailsRequestId.current) {
        setDetailsError(
          err instanceof Error
            ? err.message
            : "Unable to preview resume."
        );
      }
    } finally {
      downloadingRef.current = false;
      if (requestId === detailsRequestId.current) {
        setIsDownloading(false);
      }
    }
  }

  async function downloadResume() {
    if (!selectedApplication || downloadingRef.current) return;

    const requestId = detailsRequestId.current;
    downloadingRef.current = true;
    setIsDownloading(true);
    setDetailsError("");
    setSuccessMessage("");

    try {
      await adminApi.downloadResume(
        selectedApplication.id,
        selectedApplication.resumeFileName
      );
      if (requestId === detailsRequestId.current) {
        setSuccessMessage("Resume download started successfully.");
      }
    } catch (err) {
      if (requestId === detailsRequestId.current) {
        setDetailsError(
          err instanceof Error ? err.message : "Unable to download resume."
        );
      }
    } finally {
      downloadingRef.current = false;
      if (requestId === detailsRequestId.current) {
        setIsDownloading(false);
      }
    }
  }

  async function exportCsv() {
    setIsExporting(true);
    setDetailsError("");

    try {
      await adminApi.exportApplications(filter);
    } catch (err) {
      setDetailsError(
        err instanceof Error
          ? err.message
          : "Unable to export applications."
      );
    } finally {
      setIsExporting(false);
    }
  }

  const columns: TableColumn<CareerApplication>[] = [
    {
      key: "id",
      header: "ID",
      render: (row) => (
        <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">
          #{row.id}
        </span>
      ),
    },
    {
      key: "candidate",
      header: "Candidate",
      render: (row) => (
        <div className="flex items-center gap-2.5">
          {!row.isRead && (
            <span
              title="Unread application"
              aria-label="Unread application"
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600 ring-4 ring-blue-100"
            />
          )}
          <span className="font-bold text-[#071d38]">{row.candidate}</span>
        </div>
      ),
    },
    {
      key: "role",
      header: "Applied Position",
      render: (row) => (
        <span className="inline-flex rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700">
          {row.role}
        </span>
      ),
    },
    {
      key: "contact",
      header: "Contact",
      render: (row) => (
        <div className="text-xs text-slate-600">
          <div className="truncate">{row.email || "—"}</div>
          <div className="truncate text-slate-400">
            {row.phone || ""}
          </div>
        </div>
      ),
    },
    {
      key: "resume",
      header: "Resume",
      render: (row) => (
        <div className="flex items-center gap-2">
          <FileText size={16} className="shrink-0 text-blue-600" />
          <span
            title={row.resumeFileName}
            className="max-w-48 truncate text-sm text-slate-600"
          >
            {row.resumeFileName}
          </span>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "createdAt",
      header: "Applied At",
      className: "whitespace-nowrap text-xs text-slate-500",
      render: (row) => formatAdminDateTime(row.createdAt),
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <button
          type="button"
          aria-label={`View application ${row.id}`}
          onClick={() => void openApplication(row.id)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-[#071d38] hover:text-[#9ee034] cursor-pointer"
        >
          <Eye size={15} />
          View
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071d38] to-violet-600 text-[#9ee034] shadow-sm">
            <BriefcaseBusiness size={22} />
          </div>
          <div>
            <h2 className="m-0 text-xl font-extrabold text-[#071d38] sm:text-2xl">
              Career Applications
            </h2>
            <p className="m-0 mt-0.5 text-sm text-slate-500">
              {data
                ? `${data.totalCount} total applications received`
                : "Manage candidates and their job applications."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isExporting || isLoading || invalidDateRange}
            onClick={() => void exportCsv()}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-50 cursor-pointer"
          >
            <Download size={16} />
            {isExporting ? "Exporting..." : "Export CSV"}
          </button>

          <button
            type="button"
            disabled={isLoading || invalidDateRange}
            onClick={refresh}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw
              size={16}
              className={isLoading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>

      {detailsError && !isModalOpen && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-700"
        >
          <AlertCircle size={17} className="shrink-0" />
          {detailsError}
        </div>
      )}

      {/* Filters */}
      <AdminFilters
        filter={filter}
        statuses={APPLICATION_STATUSES}
        onChange={setFilter}
        searchPlaceholder="Candidate, position, resume..."
      />

      {/* Table */}
      {invalidDateRange ? null : isLoading ? (
        <AdminLoader message="Loading applications..." />
      ) : error ? (
        <AdminError message={error} onRetry={refresh} />
      ) : data ? (
        <>
          <AdminDataTable
            columns={columns}
            data={data.items}
            getRowKey={(row) => row.id}
            getRowClassName={(row) => (!row.isRead ? "bg-blue-50/40" : "")}
            emptyMessage="No applications match your filters."
          />

          <AdminPagination
            pageNumber={data.pageNumber}
            pageSize={data.pageSize}
            totalCount={data.totalCount}
            totalPages={data.totalPages}
            onPageChange={changePage}
            onPageSizeChange={changePageSize}
          />
        </>
      ) : null}

      {/* Modal */}
      {isModalOpen && (
        <AdminModal title="Application Details" onClose={closeApplication}>
          {isDetailsLoading ? (
            <AdminLoader message="Loading application..." />
          ) : (
            <div className="space-y-4">
              {successMessage && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-700"
                >
                  <CheckCircle2 size={17} className="shrink-0" />
                  {successMessage}
                </div>
              )}

              {detailsError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-700"
                >
                  <AlertCircle size={17} className="shrink-0" />
                  {detailsError}
                </div>
              )}

              {selectedApplication && (
                <ApplicationDetails
                  application={selectedApplication}
                  isUpdating={isUpdating || isDownloading}
                  isDownloading={isDownloading || isUpdating}
                  onStatusChange={(status, remarks) =>
                    void updateStatus(status, remarks)
                  }
                  onDownload={() => void downloadResume()}
                  onPreview={() => void previewResume()}
                  onToggleRead={() => void toggleRead()}
                  history={history}
                  isHistoryLoading={isHistoryLoading}
                />
              )}
            </div>
          )}
        </AdminModal>
      )}

      {previewUrl && (
        <dialog
          ref={previewDialogRef}
          aria-label="Resume preview"
          onCancel={(event) => {
            event.preventDefault();
            clearPreview();
          }}
          className="fixed inset-0 z-[120] m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-[#041020]/80 p-4 backdrop-blur-xs"
        >
          <div className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
              <div className="min-w-0">
                <h3 className="m-0 truncate text-sm font-extrabold text-[#071d38]">
                  Resume Preview
                  {selectedApplication?.resumeFileName
                    ? ` — ${selectedApplication.resumeFileName}`
                    : ""}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void downloadResume()}
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Download size={15} />
                  Download
                </button>
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={clearPreview}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <iframe
              title="Resume PDF preview"
              src={previewUrl}
              className="h-full w-full flex-1 border-0 bg-slate-100"
            />
          </div>
        </dialog>
      )}
    </div>
  );
}
