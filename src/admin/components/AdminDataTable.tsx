import type { ReactNode } from "react";
import AdminEmptyState from "./AdminEmptyState";

export interface TableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
}

interface AdminDataTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  getRowKey: (row: T) => string | number;
  emptyMessage?: string;
  getRowClassName?: (row: T) => string;
}

export default function AdminDataTable<T>({
  columns,
  data,
  getRowKey,
  emptyMessage = "No records found.",
  getRowClassName,
}: AdminDataTableProps<T>) {
  if (data.length === 0) {
    return <AdminEmptyState description={emptyMessage} />;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_22px_rgba(7,21,38,0.05)]">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-[#f6f9fd]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`whitespace-nowrap px-5 py-3.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 ${
                    column.className ?? ""
                  }`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {data.map((row) => (
              <tr
                key={getRowKey(row)}
                className={`transition-colors duration-150 hover:bg-blue-50/45 ${
                  getRowClassName?.(row) ?? ""
                }`}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-5 py-4 text-slate-700 ${
                      column.className ?? ""
                    }`}
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
