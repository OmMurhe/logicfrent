import { STATUS_LABELS } from "../admin.constants";

interface AdminStatusSelectProps<T extends string> {
  value: T;
  statuses: readonly T[];
  onChange: (status: T) => void;
  disabled?: boolean;
}

export default function AdminStatusSelect<T extends string>({
  value,
  statuses,
  onChange,
  disabled = false,
}: AdminStatusSelectProps<T>) {
  return (
    <select
      aria-label="Update status"
      value={value}
      disabled={disabled}
      onChange={(event) => {
        const status = statuses.find((item) => item === event.target.value);
        if (status !== undefined) {
          onChange(status);
        }
      }}
      className="h-10 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-bold text-[#071d38] shadow-xs outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {statuses.map((status) => (
        <option key={status} value={status}>
          {STATUS_LABELS[status] || status}
        </option>
      ))}
    </select>
  );
}
