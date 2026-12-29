import { History } from "lucide-react";

import type { StatusHistoryEntry } from "../types/admin.types";
import { formatAdminDateTime } from "../utils/adminDate";
import StatusBadge from "./StatusBadge";

interface AdminStatusHistoryProps {
  entries: StatusHistoryEntry[];
  isLoading: boolean;
}

export default function AdminStatusHistory({
  entries,
  isLoading,
}: AdminStatusHistoryProps) {
  return (
    <div className="border-t border-slate-200 pt-5">
      <div className="mb-3 flex items-center gap-2">
        <History size={16} className="text-slate-500" />
        <p className="m-0 text-xs font-bold uppercase tracking-wider text-slate-500">
          Status History
        </p>
      </div>

      {isLoading ? (
        <p className="m-0 text-xs text-slate-500">
          Loading history...
        </p>
      ) : entries.length === 0 ? (
        <p className="m-0 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-500">
          No status changes recorded yet.
        </p>
      ) : (
        <ul className="m-0 list-none space-y-2.5 p-0">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="rounded-xl border border-slate-200 bg-slate-50/80 p-3"
            >
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={entry.oldStatus} />
                <span className="text-xs font-bold text-slate-400">
                  →
                </span>
                <StatusBadge status={entry.newStatus} />
                <span className="ml-auto text-[11px] text-slate-500">
                  {formatAdminDateTime(entry.createdAt)}
                </span>
              </div>

              {entry.remarks && (
                <p className="mb-0 mt-2 whitespace-pre-wrap break-words text-xs leading-relaxed text-slate-700">
                  {entry.remarks}
                </p>
              )}

              {entry.changedByEmail && (
                <p className="mb-0 mt-1.5 text-[11px] text-slate-500">
                  Updated by {entry.changedByEmail}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
