import { Filter, RotateCcw, Search } from "lucide-react";
import { DEFAULT_PAGE_SIZE, STATUS_LABELS } from "../admin.constants";
import type { AdminFilter } from "../types/admin.types";

interface AdminFiltersProps {
  filter: AdminFilter;
  statuses: readonly string[];
  onChange: (filter: AdminFilter) => void;
  searchPlaceholder?: string;
  showStatus?: boolean;
  showReadStatus?: boolean;
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

export default function AdminFilters({
  filter,
  statuses,
  onChange,
  searchPlaceholder = "Search records...",
  showStatus = true,
  showReadStatus = true,
}: AdminFiltersProps) {
  function updateFilter(changes: Partial<AdminFilter>) {
    onChange({
      ...filter,
      ...changes,
      pageNumber: 1,
    });
  }

  function resetFilters() {
    onChange({
      pageNumber: 1,
      pageSize: filter.pageSize || DEFAULT_PAGE_SIZE,
    });
  }

  const activeCount = [
    filter.search?.trim(),
    filter.status,
    filter.isRead !== undefined ? "read" : "",
    filter.fromDate,
    filter.toDate,
  ].filter(Boolean).length;

  const invalidDateRange = Boolean(
    filter.fromDate && filter.toDate && filter.fromDate > filter.toDate
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_6px_22px_rgba(7,21,38,0.04)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Filter size={16} />
          </span>
          <h3 className="m-0 text-sm font-extrabold text-[#071d38]">
            Search &amp; Filters
          </h3>
          {activeCount > 0 && (
            <span className="rounded-full bg-[#071d38] px-2 py-0.5 text-[10px] font-bold text-[#9ee034]">
              {activeCount} active
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Quick 1-click unread toggle */}
          {showReadStatus && (
            <button
              type="button"
              onClick={() =>
                updateFilter({
                  isRead: filter.isRead === false ? undefined : false,
                })
              }
              className={`rounded-full border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                filter.isRead === false
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300 hover:text-blue-700"
              }`}
            >
              Unread Only
            </button>
          )}

          {activeCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-5">
        {/* Search */}
        <div>
          <label
            htmlFor="admin-search"
            className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-500"
          >
            Search
          </label>
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              id="admin-search"
              type="search"
              value={filter.search ?? ""}
              maxLength={200}
              placeholder={searchPlaceholder}
              onChange={(e) => updateFilter({ search: e.target.value })}
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {/* Status */}
        {showStatus && (
          <div>
            <label
              htmlFor="admin-status"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-500"
            >
              Status
            </label>
            <select
              id="admin-status"
              value={filter.status ?? ""}
              onChange={(e) =>
                updateFilter({ status: e.target.value || undefined })
              }
              className={inputClass}
            >
              <option value="">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABELS[status] || status}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Read Status */}
        {showReadStatus && (
          <div>
            <label
              htmlFor="admin-read-status"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-500"
            >
              Read Status
            </label>
            <select
              id="admin-read-status"
              value={filter.isRead === undefined ? "" : String(filter.isRead)}
              onChange={(e) =>
                updateFilter({
                  isRead:
                    e.target.value === "" ? undefined : e.target.value === "true",
                })
              }
              className={inputClass}
            >
              <option value="">All Records</option>
              <option value="true">Read</option>
              <option value="false">Unread</option>
            </select>
          </div>
        )}

        {/* From Date */}
        <div>
          <label
            htmlFor="admin-from-date"
            className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-500"
          >
            From Date
          </label>
          <input
            id="admin-from-date"
            type="date"
            value={filter.fromDate ?? ""}
            max={filter.toDate || "9999-12-30"}
            onChange={(e) =>
              updateFilter({ fromDate: e.target.value || undefined })
            }
            className={inputClass}
          />
        </div>

        {/* To Date */}
        <div>
          <label
            htmlFor="admin-to-date"
            className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-500"
          >
            To Date
          </label>
          <input
            id="admin-to-date"
            type="date"
            value={filter.toDate ?? ""}
            min={filter.fromDate}
            max="9999-12-30"
            onChange={(e) =>
              updateFilter({ toDate: e.target.value || undefined })
            }
            className={inputClass}
          />
        </div>
      </div>

      {invalidDateRange && (
        <p role="alert" className="mb-0 mt-3 text-xs font-semibold text-rose-600">
          From Date cannot be greater than To Date.
        </p>
      )}
    </div>
  );
}
