import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";

interface AdminModalProps {
  title: string;
  children: ReactNode;
  onClose: () => void;
}

export default function AdminModal({
  title,
  children,
  onClose,
}: AdminModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-0 shadow-[0_30px_90px_rgba(4,16,32,0.35)] backdrop:bg-[#041020]/60 backdrop:backdrop-blur-xs"
    >
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-[#1656d9] via-[#06b6d4] to-[#9ee034]"
      />

      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
        <h2 id={titleId} className="m-0 text-lg font-extrabold text-[#071d38]">
          {title}
        </h2>

        <button
          type="button"
          aria-label="Close details"
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X size={19} />
        </button>
      </div>

      <div className="max-h-[75vh] overflow-y-auto p-6">{children}</div>
    </dialog>
  );
}
