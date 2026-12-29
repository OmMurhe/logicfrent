import { LoaderCircle } from "lucide-react";

interface AdminLoaderProps {
  message?: string;
}

export default function AdminLoader({
  message = "Loading data...",
}: AdminLoaderProps) {
  return (
    <div
      role="status"
      className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white/80"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#071d38] text-[#9ee034] shadow-md">
        <LoaderCircle size={24} className="animate-spin" />
      </div>
      <p className="m-0 text-sm font-semibold text-slate-600">{message}</p>
    </div>
  );
}
