import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LayoutDashboard,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { useAdminAuth } from "../context/AdminAuthContext";
import { ADMIN_ROUTES } from "../admin.constants";

const features = [
  "Centralized Business Management Dashboard",
  "Manage Customer Enquiries & Leads in Real Time",
  "Track Career Applications & Hiring Funnel",
  "Secure Resume Access & One-Click Downloads",
  "Actionable Status & Pipeline Visualizations",
];

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      await login({
        email: email.trim(),
        password,
      });
      const from = (
        location.state as { from?: string } | null
      )?.from;

      navigate(
        from && from.startsWith("/admin/")
          ? from
          : ADMIN_ROUTES.DASHBOARD,
        { replace: true }
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-dvh w-full bg-[#f2f6fb]">
      {/* LEFT BRAND PANEL */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#041020] via-[#071d38] to-[#0b355c] px-12 py-10 text-white lg:flex xl:px-20">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-[#06b6d4]/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full bg-[#9ee034]/15 blur-[110px]"
        />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-4">
          <div className="flex h-14 items-center rounded-2xl bg-white px-4 py-2 shadow-xl">
            <img
              src="/assets/logicbridge-full-logo-cropped.png"
              alt="LogicBridge"
              className="h-9 w-auto object-contain"
            />
          </div>
        </div>

        {/* Main Message */}
        <div className="relative z-10 max-w-xl py-4">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#9ee034]/35 bg-[#9ee034]/12 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#9ee034]">
            <Sparkles size={14} />
            Admin Command Portal
          </div>

          <h1 className="mb-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white xl:text-5xl">
            Unified Business{" "}
            <span className="text-gradient-brand">Management</span> Platform.
          </h1>

          <p className="mb-8 text-base leading-7 text-slate-300 xl:text-lg">
            Monitor incoming enquiries, manage recruitment pipelines, and keep
            every workflow organized from one secure workspace.
          </p>

          <div className="space-y-3.5">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9ee034]/15 text-[#9ee034]">
                  <CheckCircle2 size={15} />
                </span>
                <span className="text-sm font-medium text-slate-100">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-2.5 text-xs font-semibold text-slate-300">
          <ShieldCheck size={17} className="text-[#9ee034]" />
          Secure &amp; Authorized Administrative Access
        </div>
      </div>

      {/* RIGHT LOGIN FORM */}
      <div className="flex w-full flex-col items-center justify-center px-5 py-8 lg:w-1/2">
        <div className="w-full max-w-[440px]">
          {/* Mobile Brand Mark */}
          <div className="mb-6 flex justify-center lg:hidden">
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
                <LayoutDashboard size={24} />
              </div>

              <h2 className="m-0 text-2xl font-extrabold tracking-tight text-[#071d38]">
                Sign In to Admin Portal
              </h2>
              <p className="mb-6 mt-1.5 text-sm text-slate-500">
                Enter your administrator credentials to continue.
              </p>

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
                    htmlFor="admin-email"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="admin-email"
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

                <div>
                  <label
                    htmlFor="admin-password"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <LockKeyhole
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      maxLength={256}
                      required
                      disabled={isSubmitting}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#071d38] via-[#0f3460] to-[#1656d9] text-sm font-bold text-white shadow-[0_12px_26px_rgba(7,29,56,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(22,86,217,0.3)] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign In to Portal
                      <ArrowRight size={17} className="text-[#9ee034]" />
                    </>
                  )}
                </button>

                <div className="text-right">
                  <Link
                    to={ADMIN_ROUTES.FORGOT_PASSWORD}
                    className="text-xs font-bold text-blue-700 transition hover:text-blue-900"
                  >
                    Forgot password?
                  </Link>
                </div>
              </form>

              <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                <ShieldCheck size={15} className="text-blue-600" />
                Authorized personnel only
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700"
            >
              <ArrowLeft size={16} />
              Back to website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
