import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  HardDrive,
  Loader2,
  RefreshCw,
  Trash2,
} from "lucide-react";

import { adminApi } from "../services/adminApi";
import type { OrphanScanResponse } from "../types/admin.types";

export default function AdminStoragePage() {
  const [result, setResult] = useState<OrphanScanResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function scan() {
    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      setResult(await adminApi.scanOrphanFiles());
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to scan resume storage."
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteOrphans() {
    if (
      !window.confirm(
        "Delete all unreferenced resume files? Referenced applications will not be affected."
      )
    ) {
      return;
    }

    setIsDeleting(true);
    setError("");
    setMessage("");

    try {
      const response = await adminApi.deleteOrphanFiles();
      setResult(response);
      setMessage(
        `${response.deletedCount} unreferenced file(s) deleted.`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete orphan files."
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071d38] to-[#1656d9] text-[#9ee034] shadow-sm">
            <HardDrive size={22} />
          </div>
          <div>
            <h2 className="m-0 text-xl font-extrabold text-[#071d38] sm:text-2xl">
              Resume Storage Maintenance
            </h2>
            <p className="m-0 mt-0.5 text-sm text-slate-500">
              Inspect and clean up unreferenced resume files on disk.
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={isLoading || isDeleting}
          onClick={() => void scan()}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-50 cursor-pointer"
        >
          {isLoading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <RefreshCw size={16} />
          )}
          Scan Storage
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700"
        >
          <AlertCircle size={17} />
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700"
        >
          <CheckCircle2 size={17} />
          {message}
        </div>
      )}

      {result ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="m-0 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Files on Disk
              </p>
              <p className="m-0 mt-2 text-3xl font-extrabold text-[#071d38]">
                {result.totalFilesOnDisk}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="m-0 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Referenced by Applications
              </p>
              <p className="m-0 mt-2 text-3xl font-extrabold text-emerald-600">
                {result.referencedFiles}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="m-0 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Unreferenced Orphans
              </p>
              <p className="m-0 mt-2 text-3xl font-extrabold text-amber-600">
                {result.orphanFiles.length}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="m-0 text-base font-extrabold text-[#071d38]">
                Orphan Files
              </h3>

              <button
                type="button"
                disabled={isDeleting || result.orphanFiles.length === 0}
                onClick={() => void deleteOrphans()}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-rose-600 px-4 text-xs font-bold text-white transition hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
              >
                {isDeleting ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Trash2 size={15} />
                )}
                Delete Orphan Files
              </button>
            </div>

            {result.orphanFiles.length === 0 ? (
              <p className="m-0 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                No unreferenced resume files found. Storage is clean.
              </p>
            ) : (
              <ul className="m-0 max-h-80 list-none space-y-2 overflow-y-auto p-0">
                {result.orphanFiles.map((name) => (
                  <li
                    key={name}
                    className="break-all rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Click <strong>Scan Storage</strong> to inspect resume files.
        </div>
      )}
    </div>
  );
}
