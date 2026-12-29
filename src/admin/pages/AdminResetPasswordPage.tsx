import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
} from "lucide-react";

import { adminApi } from "../services/adminApi";
import { ADMIN_ROUTES } from "../admin.constants";

export default function AdminResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token") ?? "";
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    setError("");

    if (!token) {
      setError("Reset link is missing a token. Please request a new one.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await adminApi.resetPassword(
        token,
        newPassword
      );
      if (!response.ok) throw new Error(response.message);
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reset your password."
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
              Reset Password
            </h1>
            <p className="mb-6 mt-1.5 text-sm text-slate-500">
              Choose a strong new password for your admin account.
            </p>

            {success ? (
              <div className="space-y-4">
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  <span>
                    Password reset successfully. Please sign in with your new
                    password.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate(ADMIN_ROUTES.LOGIN, { replace: true })
                  }
                  className="flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#071d38] to-[#1656d9] text-sm font-bold text-white shadow-md transition hover:brightness-110 cursor-pointer"
                >
                  Go to Sign In
                </button>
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
                      htmlFor="reset-password"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                    >
                      New Password
                    </label>
                    <div className="relative">
                      <LockKeyhole
                        size={17}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="reset-password"
                        type={showPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        autoComplete="new-password"
                        minLength={12}
                        maxLength={256}
                        required
                        disabled={isSubmitting || !token}
                        placeholder="At least 12 characters"
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
                      />
                      <button
                        type="button"
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>
                    </div>
                    <p className="mb-0 mt-1.5 text-xs text-slate-500">
                      Minimum 12 characters with uppercase, lowercase and a
                      digit.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="reset-confirm"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                    >
                      Confirm New Password
                    </label>
                    <input
                      id="reset-confirm"
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) =>
                        setConfirmPassword(e.target.value)
                      }
                      autoComplete="new-password"
                      minLength={12}
                      maxLength={256}
                      required
                      disabled={isSubmitting || !token}
                      placeholder="Re-enter new password"
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || !token}
                    className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#071d38] via-[#0f3460] to-[#1656d9] text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Updating...
                      </>
                    ) : (
                      "Reset Password"
                    )}
                  </button>
                </form>
              </>
            )}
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
