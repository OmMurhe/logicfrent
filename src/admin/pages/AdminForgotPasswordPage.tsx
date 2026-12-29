import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { adminApi } from "../services/adminApi";
import { ADMIN_ROUTES } from "../admin.constants";

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      const response = await adminApi.forgotPassword(email.trim());
      if (!response.ok) throw new Error(response.message);
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to process your request."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-[#f2f6fb] px-5 py-8">
      <div className="w-full max-w-[440px]">
        <div className="mb-6 flex justify-center">
          <img
            src="/assets/logicbridge-full-logo-cropped.png"
            alt="LogicBridge"
            className="h-11 w-auto object-contain"
          />
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(7,21,38,0.1)]">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#1656d9] via-[#06b6d4] to-[#9ee034]" />

          <div className="p-7 sm:p-8">
            <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071d38] to-[#1656d9] text-[#9ee034] shadow-md">
              <LockKeyhole size={24} />
            </div>

            <h1 className="m-0 text-2xl font-extrabold tracking-tight text-[#071d38]">
              Forgot Password
            </h1>
            <p className="mb-6 mt-1.5 text-sm text-slate-500">
              Enter your admin email and we'll send a secure password reset
              link if an account exists.
            </p>

            {sent ? (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800"
              >
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                <span>
                  If an account exists for that email, a password reset link
                  has been sent. The link expires in 30 minutes.
                </span>
              </div>
            ) : (
              <>
                {error && (
                  <div
                    role="alert"
                    className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
                  >
                    <AlertCircle size={17} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="forgot-email"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                    >
                      Admin Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        size={17}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="forgot-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@logicbridgesoftware.com"
                        autoComplete="username"
                        maxLength={254}
                        required
                        disabled={isSubmitting}
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#071d38] via-[#0f3460] to-[#1656d9] text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Reset Link"
                    )}
                  </button>
                </form>
              </>
            )}

            <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
              <ShieldCheck size={15} className="text-blue-600" />
              Secure recovery for authorized administrators
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-center">
          <Link
            to={ADMIN_ROUTES.LOGIN}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700"
          >
            <ArrowLeft size={16} />
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
