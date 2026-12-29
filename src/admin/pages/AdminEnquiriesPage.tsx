import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Eye,
  Mail,
  RefreshCw,
} from "lucide-react";

import { adminApi } from "../services/adminApi";
import { ENQUIRY_STATUSES } from "../admin.constants";
import { useAdminList } from "../hooks/useAdminList";
import { formatAdminDateTime } from "../utils/adminDate";

import type {
  Enquiry,
  EnquiryStatus,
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
import EnquiryDetails from "../components/EnquiryDetails";

export default function AdminEnquiriesPage() {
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
  } = useAdminList(adminApi.getEnquiries);

  const [selectedEnquiry, setSelectedEnquiry] =
    useState<Enquiry | null>(null);
  const [history, setHistory] = useState<StatusHistoryEntry[]>([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const detailsRequestId = useRef(0);
  const updatingRef = useRef(false);

  useEffect(() => {
    return () => {
      detailsRequestId.current++;
    };
  }, []);

  const deepLinkId = Number(searchParams.get("id"));

  useEffect(() => {
    if (Number.isInteger(deepLinkId) && deepLinkId > 0) {
      void openEnquiry(deepLinkId);
      setSearchParams({}, { replace: true });
    }
    // Open only once when navigating in with an id parameter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deepLinkId]);

  async function loadHistory(id: number, requestId: number) {
    setIsHistoryLoading(true);

    try {
      const entries = await adminApi.getEnquiryHistory(id);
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

  async function openEnquiry(id: number) {
    if (updatingRef.current) return;

    const requestId = ++detailsRequestId.current;
    setIsModalOpen(true);
    setSelectedEnquiry(null);
    setHistory([]);
    setDetailsError("");
    setSuccessMessage("");
    setIsDetailsLoading(true);

    try {
      const response = await adminApi.getEnquiry(id);
      if (requestId !== detailsRequestId.current) return;
      setSelectedEnquiry(response);
      refresh();
      void loadHistory(id, requestId);
    } catch (err) {
      if (requestId !== detailsRequestId.current) return;
      setDetailsError(
        err instanceof Error
          ? err.message
          : "Unable to load enquiry details."
      );
    } finally {
      if (requestId === detailsRequestId.current) {
        setIsDetailsLoading(false);
      }
    }
  }

  function closeEnquiry() {
    if (updatingRef.current) return;
    detailsRequestId.current++;
    setIsModalOpen(false);
    setSelectedEnquiry(null);
    setDetailsError("");
    setSuccessMessage("");
    refresh();
  }

  async function updateStatus(
    status: EnquiryStatus,
    remarks: string
  ) {
    if (!selectedEnquiry || updatingRef.current) {
      return;
    }

    const enquiryId = selectedEnquiry.id;
    const requestId = detailsRequestId.current;
    updatingRef.current = true;

    setIsUpdating(true);
    setDetailsError("");
    setSuccessMessage("");

    try {
      const response = await adminApi.updateEnquiryStatus(
        enquiryId,
        status,
        remarks
      );
      if (!response.ok) throw new Error(response.message);
      if (requestId !== detailsRequestId.current) return;

      setSuccessMessage(response.message);
      refresh();

      const [updatedEnquiry, updatedHistory] = await Promise.all([
        adminApi.getEnquiry(enquiryId),
        adminApi.getEnquiryHistory(enquiryId),
      ]);

      if (requestId === detailsRequestId.current) {
        setSelectedEnquiry(updatedEnquiry);
        setHistory(updatedHistory);
      }
    } catch (err) {
      if (requestId === detailsRequestId.current) {
        setDetailsError(
          err instanceof Error
            ? err.message
            : "Unable to update enquiry."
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
    if (!selectedEnquiry || updatingRef.current) return;

    const enquiryId = selectedEnquiry.id;
    const requestId = detailsRequestId.current;
    updatingRef.current = true;
    setIsUpdating(true);
    setDetailsError("");

    try {
      const nextRead = !selectedEnquiry.isRead;
      const response = await adminApi.updateEnquiryRead(
        enquiryId,
        nextRead
      );

      if (requestId === detailsRequestId.current) {
        setSelectedEnquiry((prev) =>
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

  async function exportCsv() {
    setIsExporting(true);
    setDetailsError("");

    try {
      await adminApi.exportEnquiries(filter);
    } catch (err) {
      setDetailsError(
        err instanceof Error
          ? err.message
          : "Unable to export enquiries."
      );
    } finally {
      setIsExporting(false);
    }
  }

  const columns: TableColumn<Enquiry>[] = [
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
      key: "name",
      header: "Name",
      render: (row) => (
        <div className="flex items-center gap-2.5">
          {!row.isRead && (
            <span
              title="Unread enquiry"
              aria-label="Unread enquiry"
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600 ring-4 ring-blue-100"
            />
          )}
          <span className="font-bold text-[#071d38]">{row.name}</span>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (row) => (
        <span className="whitespace-nowrap text-slate-600">{row.email}</span>
      ),
    },
    {
      key: "company",
      header: "Company",
      render: (row) => row.company || "—",
    },
    {
      key: "service",
      header: "Service",
      render: (row) => (
        <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          {row.service}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "createdAt",
      header: "Received At",
      className: "whitespace-nowrap text-xs text-slate-500",
      render: (row) => formatAdminDateTime(row.createdAt),
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <button
          type="button"
          aria-label={`View enquiry ${row.id}`}
          onClick={() => void openEnquiry(row.id)}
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
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071d38] to-[#1656d9] text-[#9ee034] shadow-sm">
            <Mail size={22} />
          </div>
          <div>
            <h2 className="m-0 text-xl font-extrabold text-[#071d38] sm:text-2xl">
              Contact Enquiries
            </h2>
            <p className="m-0 mt-0.5 text-sm text-slate-500">
              {data
                ? `${data.totalCount} total enquiries in database`
                : "Manage enquiries received from your website."}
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
        statuses={ENQUIRY_STATUSES}
        onChange={setFilter}
        searchPlaceholder="Name, email, company..."
      />

      {/* Table */}
      {invalidDateRange ? null : isLoading ? (
        <AdminLoader message="Loading enquiries..." />
      ) : error ? (
        <AdminError message={error} onRetry={refresh} />
      ) : data ? (
        <>
          <AdminDataTable
            columns={columns}
            data={data.items}
            getRowKey={(row) => row.id}
            getRowClassName={(row) => (!row.isRead ? "bg-blue-50/40" : "")}
            emptyMessage="No enquiries match your filters."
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
        <AdminModal title="Enquiry Details" onClose={closeEnquiry}>
          {isDetailsLoading ? (
            <AdminLoader message="Loading enquiry..." />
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

              {selectedEnquiry && (
                <EnquiryDetails
                  enquiry={selectedEnquiry}
                  isUpdating={isUpdating}
                  onStatusChange={(status, remarks) =>
                    void updateStatus(status, remarks)
                  }
                  onToggleRead={() => void toggleRead()}
                  history={history}
                  isHistoryLoading={isHistoryLoading}
                />
              )}
            </div>
          )}
        </AdminModal>
      )}
    </div>
  );
}
