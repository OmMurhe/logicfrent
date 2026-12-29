import { Inbox } from "lucide-react";

interface AdminEmptyStateProps {
  title?: string;
  description?: string;
}

export default function AdminEmptyState({
  title = "No records found",
  description = "There are no records to display.",
}: AdminEmptyStateProps) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">

      <div className="mb-4 rounded-full bg-slate-100 p-4">
        <Inbox
          size={30}
          className="text-slate-400"
        />
      </div>

      <h3 className="font-semibold text-slate-800">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>

    </div>
  );
}