import {
  AlertCircle,
  RefreshCw,
} from "lucide-react";

interface AdminErrorProps {
  message: string;
  onRetry?: () => void;
}

export default function AdminError({
  message,
  onRetry,
}: AdminErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 p-6 text-center"
    >
      <AlertCircle
        size={32}
        className="mx-auto mb-3 text-red-500"
      />

      <h3 className="font-semibold text-red-800">
        Unable to load data
      </h3>

      <p className="mt-2 text-sm text-red-600">
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      )}
    </div>
  );
}