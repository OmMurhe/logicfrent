import { RefreshCw, ShieldCheck } from "lucide-react";

import { adminApi } from "../services/adminApi";
import { useAdminList } from "../hooks/useAdminList";
import { formatAdminDateTime } from "../utils/adminDate";
import AdminDataTable from "../components/AdminDataTable";
import type { TableColumn } from "../components/AdminDataTable";
import AdminFilters from "../components/AdminFilters";
import AdminPagination from "../components/AdminPagination";
import AdminLoader from "../components/AdminLoader";
import AdminError from "../components/AdminError";
import type { AuditLogEntry } from "../types/admin.types";

export default function AdminAuditLogsPage() {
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
  } = useAdminList(adminApi.getAuditLogs);

  const columns: TableColumn<AuditLogEntry>[] = [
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
      key: "action",
      header: "Action",
      render: (row) => (
        <span className="font-bold text-[#071d38]">{row.action}</span>
      ),
    },
    {
      key: "entity",
      header: "Entity",
      render: (row) => (
        <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          {row.entityType}
          {row.entityId ? ` #${row.entityId}` : ""}
        </span>
      ),
    },
    {
      key: "adminEmail",
      header: "Performed By",
      render: (row) => (
        <span className="text-sm text-slate-600">
          {row.adminEmail || "System"}
        </span>
      ),
    },
    {
      key: "details",
      header: "Details",
      render: (row) => (
        <span
          title={row.details ?? ""}
          className="block max-w-xs truncate text-xs text-slate-500"
        >
          {row.details || "—"}
        </span>
      ),
    },
    {
      key: "createdAt",
      header: "Timestamp",
      className: "whitespace-nowrap text-xs text-slate-500",
      render: (row) => formatAdminDateTime(row.createdAt),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071d38] to-[#1656d9] text-[#9ee034] shadow-sm">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h2 className="m-0 text-xl font-extrabold text-[#071d38] sm:text-2xl">
              Audit Logs
            </h2>
            <p className="m-0 mt-0.5 text-sm text-slate-500">
              {data
                ? `${data.totalCount} recorded admin actions`
                : "Review administrative activity across the portal."}
            </p>
          </div>
        </div>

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

      <AdminFilters
        filter={filter}
        statuses={[]}
        onChange={setFilter}
        showStatus={false}
        showReadStatus={false}
        searchPlaceholder="Action, entity, admin email..."
      />

      {invalidDateRange ? null : isLoading ? (
        <AdminLoader message="Loading audit logs..." />
      ) : error ? (
        <AdminError message={error} onRetry={refresh} />
      ) : data ? (
        <>
          <AdminDataTable
            columns={columns}
            data={data.items}
            getRowKey={(row) => row.id}
            emptyMessage="No audit logs match your filters."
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
    </div>
  );
}
