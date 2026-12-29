import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { PAGE_SIZE_OPTIONS } from "../admin.constants";

interface AdminPaginationProps {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  disabled?: boolean;
}

const buttonClass =
  "flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer";

export default function AdminPagination({
  pageNumber,
  pageSize,
  totalCount,
  totalPages,
  onPageChange,
  onPageSizeChange,
  disabled = false,
}: AdminPaginationProps) {
  const startRecord =
    totalCount === 0
      ? 0
      : Math.min((pageNumber - 1) * pageSize + 1, totalCount);

  const endRecord = Math.min(pageNumber * pageSize, totalCount);

  const hasPrevious = pageNumber > 1;
  const hasNext = pageNumber < totalPages;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-[0_6px_22px_rgba(7,21,38,0.04)]">
      <p className="m-0 text-sm text-slate-500">
        Showing{" "}
        <span className="font-bold text-[#071d38]">
          {startRecord}–{endRecord}
        </span>{" "}
        of <span className="font-bold text-[#071d38]">{totalCount}</span>{" "}
        records
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <label
            htmlFor="admin-page-size"
            className="text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Rows
          </label>
          <select
            id="admin-page-size"
            value={pageSize}
            disabled={disabled}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-blue-500"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="First page"
            title="First page"
            disabled={disabled || !hasPrevious}
            onClick={() => onPageChange(1)}
            className={buttonClass}
          >
            <ChevronsLeft size={16} />
          </button>

          <button
            type="button"
            aria-label="Previous page"
            title="Previous page"
            disabled={disabled || !hasPrevious}
            onClick={() => onPageChange(pageNumber - 1)}
            className={buttonClass}
          >
            <ChevronLeft size={16} />
          </button>

          <span className="rounded-xl bg-[#071d38] px-3.5 py-1.5 text-xs font-extrabold text-[#9ee034]">
            {totalPages === 0 ? 0 : pageNumber} / {totalPages}
          </span>

          <button
            type="button"
            aria-label="Next page"
            title="Next page"
            disabled={disabled || !hasNext}
            onClick={() => onPageChange(pageNumber + 1)}
            className={buttonClass}
          >
            <ChevronRight size={16} />
          </button>

          <button
            type="button"
            aria-label="Last page"
            title="Last page"
            disabled={disabled || !hasNext}
            onClick={() => onPageChange(totalPages)}
            className={buttonClass}
          >
            <ChevronsRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
