import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BellRing,
  BriefcaseBusiness,
  CalendarDays,
  Mail,
  RefreshCw,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

import { adminApi } from "../services/adminApi";
import { useAdminAuth } from "../context/AdminAuthContext";
import { ADMIN_ROUTES } from "../admin.constants";
import type { DashboardResponse } from "../types/admin.types";

import StatCard from "../components/StatCard";
import AdminLoader from "../components/AdminLoader";
import AdminError from "../components/AdminError";
import StatusBadge from "../components/StatusBadge";
import { formatAdminDateTime } from "../utils/adminDate";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function percentage(part: number, total: number) {
  return total > 0 ? Math.round((part / total) * 100) : 0;
}

interface StatusRowProps {
  label: string;
  count: number;
  total: number;
  barClass: string;
}

function StatusRow({ label, count, total, barClass }: StatusRowProps) {
  const pct = percentage(count, total);

  return (
    <div className="flex items-center gap-3">
      <span className="w-28 shrink-0 text-xs font-semibold text-slate-600 sm:w-32">
        {label}
      </span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
        <div
          style={{ width: `${pct}%` }}
          className={`h-full rounded-full transition-all duration-500 ${barClass}`}
        />
      </div>
      <span className="w-8 shrink-0 text-right text-sm font-extrabold text-[#071d38]">
        {count}
      </span>
      <span className="w-10 shrink-0 text-right text-[11px] font-semibold text-slate-400">
        {pct}%
      </span>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { user } = useAdminAuth();

  const [data, setData] = useState<DashboardResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const requestId = useRef(0);

  const loadDashboard = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setIsLoading(true);
    setError("");

    try {
      const response = await adminApi.getDashboard();
      if (currentRequest === requestId.current) {
        setData(response);
        setLastUpdated(new Date());
      }
    } catch (err) {
      if (currentRequest === requestId.current) {
        setError(
          err instanceof Error ? err.message : "Unable to load dashboard."
        );
      }
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
    return () => {
      requestId.current++;
    };
  }, [loadDashboard]);

  const totalUnread = data
    ? data.unreadEnquiries + data.unreadApplications
    : 0;

  const trends = data?.dailyTrends ?? [];
  const weeklyEnquiries = trends.reduce((sum, p) => sum + p.enquiries, 0);
  const weeklyApplications = trends.reduce((sum, p) => sum + p.applications, 0);
  const trendMax = Math.max(
    1,
    ...trends.map((p) => Math.max(p.enquiries, p.applications))
  );

  return (
    <div className="space-y-6">
      {/* Simple welcome + quick actions */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#041020] via-[#071d38] to-[#0c355c] p-6 text-white shadow-[0_16px_40px_rgba(4,16,32,0.16)] sm:p-7">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40"
        />
        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="m-0 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {getGreeting()}, {user?.fullName || "Admin"} 👋
            </h2>
            <p className="mb-0 mt-1.5 text-sm text-slate-300">
              {data
                ? totalUnread > 0
                  ? `${totalUnread} unread item${totalUnread === 1 ? "" : "s"} need your attention.`
                  : "All caught up — no unread items."
                : "Your enquiries and applications at a glance."}
              {lastUpdated && (
                <span className="ml-2 text-xs text-slate-400">
                  · Updated{" "}
                  {lastUpdated.toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={ADMIN_ROUTES.ENQUIRIES}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#9ee034] px-4 text-xs font-extrabold text-[#041020] transition hover:brightness-105"
            >
              <Mail size={15} />
              Enquiries
            </Link>
            <Link
              to={ADMIN_ROUTES.APPLICATIONS}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-xs font-bold text-white transition hover:bg-white/20"
            >
              <BriefcaseBusiness size={15} />
              Applications
            </Link>
            <button
              type="button"
              disabled={isLoading}
              onClick={() => void loadDashboard()}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-3.5 text-xs font-bold text-slate-200 transition hover:bg-white/15 disabled:opacity-50 cursor-pointer"
              title="Refresh dashboard"
            >
              <RefreshCw
                size={15}
                className={isLoading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>
      </section>

      {isLoading ? (
        <AdminLoader message="Loading dashboard..." />
      ) : error ? (
        <AdminError message={error} onRetry={() => void loadDashboard()} />
      ) : data ? (
        <>
          {/* One clear call to action when work is waiting */}
          {totalUnread > 0 && (
            <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <BellRing size={19} />
                </span>
                <div>
                  <p className="m-0 text-sm font-bold text-amber-900">
                    {totalUnread} unread item{totalUnread === 1 ? "" : "s"} to
                    review
                  </p>
                  <p className="m-0 text-xs text-amber-700">
                    {data.unreadEnquiries} enquiries ·{" "}
                    {data.unreadApplications} applications
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {data.unreadEnquiries > 0 && (
                  <Link
                    to={ADMIN_ROUTES.ENQUIRIES}
                    className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-amber-700"
                  >
                    Open Enquiries
                  </Link>
                )}
                {data.unreadApplications > 0 && (
                  <Link
                    to={ADMIN_ROUTES.APPLICATIONS}
                    className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-amber-800 transition hover:bg-amber-100"
                  >
                    Open Applications
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* 1. Main numbers */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Enquiries"
              value={data.totalEnquiries}
              icon={Mail}
              color="blue"
              badge={
                data.unreadEnquiries > 0
                  ? `${data.unreadEnquiries} unread`
                  : undefined
              }
            />
            <StatCard
              title="Total Applications"
              value={data.totalApplications}
              icon={BriefcaseBusiness}
              color="purple"
              badge={
                data.unreadApplications > 0
                  ? `${data.unreadApplications} unread`
                  : undefined
              }
            />
            <StatCard
              title="Today's Enquiries"
              value={data.todayEnquiries}
              icon={CalendarDays}
              color="green"
              description="Received today (UTC)"
            />
            <StatCard
              title="Today's Applications"
              value={data.todayApplications}
              icon={Users}
              color="cyan"
              description="Submitted today (UTC)"
            />
          </section>

          {/* 2. Status breakdown — same simple layout for both */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-2">
                <div>
                  <h3 className="m-0 text-base font-extrabold text-[#071d38]">
                    Enquiries by Status
                  </h3>
                  <p className="m-0 mt-0.5 text-xs text-slate-500">
                    {data.totalEnquiries} total
                  </p>
                </div>
                <Link
                  to={ADMIN_ROUTES.ENQUIRIES}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  Manage <ArrowRight size={14} />
                </Link>
              </div>

              <div className="space-y-3.5">
                <StatusRow
                  label="New"
                  count={data.newEnquiries}
                  total={data.totalEnquiries}
                  barClass="bg-blue-500"
                />
                <StatusRow
                  label="In Progress"
                  count={data.inProgressEnquiries}
                  total={data.totalEnquiries}
                  barClass="bg-amber-400"
                />
                <StatusRow
                  label="Completed"
                  count={data.completedEnquiries}
                  total={data.totalEnquiries}
                  barClass="bg-emerald-500"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-2">
                <div>
                  <h3 className="m-0 text-base font-extrabold text-[#071d38]">
                    Applications by Stage
                  </h3>
                  <p className="m-0 mt-0.5 text-xs text-slate-500">
                    {data.totalApplications} total
                  </p>
                </div>
                <Link
                  to={ADMIN_ROUTES.APPLICATIONS}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  Manage <ArrowRight size={14} />
                </Link>
              </div>

              <div className="space-y-3.5">
                <StatusRow
                  label="New"
                  count={data.newApplications}
                  total={data.totalApplications}
                  barClass="bg-blue-500"
                />
                <StatusRow
                  label="Under Review"
                  count={data.underReviewApplications}
                  total={data.totalApplications}
                  barClass="bg-amber-400"
                />
                <StatusRow
                  label="Shortlisted"
                  count={data.shortlistedApplications}
                  total={data.totalApplications}
                  barClass="bg-violet-500"
                />
                <StatusRow
                  label="Selected"
                  count={data.selectedApplications}
                  total={data.totalApplications}
                  barClass="bg-emerald-500"
                />
                <StatusRow
                  label="Rejected"
                  count={data.rejectedApplications}
                  total={data.totalApplications}
                  barClass="bg-rose-500"
                />
              </div>
            </div>
          </section>

          {/* 3. 7-day activity */}
          {trends.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="m-0 text-base font-extrabold text-[#071d38]">
                    Last 7 Days
                  </h3>
                  <p className="m-0 mt-0.5 text-xs text-slate-500">
                    {weeklyEnquiries} enquiries · {weeklyApplications}{" "}
                    applications (UTC)
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                    Enquiries
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-violet-600" />
                    Applications
                  </span>
                </div>
              </div>

              <div className="grid h-40 grid-cols-7 items-end gap-2 sm:gap-4">
                {trends.map((point) => (
                  <div
                    key={point.date}
                    className="flex h-full flex-col items-center justify-end gap-1.5"
                    title={`${point.date}: ${point.enquiries} enquiries, ${point.applications} applications`}
                  >
                    <div className="flex h-full w-full items-end justify-center gap-1">
                      <div className="flex h-full w-1/2 max-w-[22px] flex-col items-center justify-end gap-1">
                        <span className="text-[10px] font-bold text-blue-700">
                          {point.enquiries || ""}
                        </span>
                        <div
                          style={{
                            height: `${Math.max(
                              point.enquiries > 0 ? 8 : 3,
                              Math.round((point.enquiries / trendMax) * 100)
                            )}%`,
                          }}
                          className="w-full rounded-t-md bg-blue-600/90"
                        />
                      </div>
                      <div className="flex h-full w-1/2 max-w-[22px] flex-col items-center justify-end gap-1">
                        <span className="text-[10px] font-bold text-violet-700">
                          {point.applications || ""}
                        </span>
                        <div
                          style={{
                            height: `${Math.max(
                              point.applications > 0 ? 8 : 3,
                              Math.round((point.applications / trendMax) * 100)
                            )}%`,
                          }}
                          className="w-full rounded-t-md bg-violet-600/90"
                        />
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500 sm:text-xs">
                      {point.date.slice(5)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 4. Recent submissions side by side */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="m-0 text-base font-extrabold text-[#071d38]">
                  Recent Enquiries
                </h3>
                <Link
                  to={ADMIN_ROUTES.ENQUIRIES}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  View All <ArrowRight size={14} />
                </Link>
              </div>

              {data.recentEnquiries?.length ? (
                <ul className="m-0 list-none space-y-2 p-0">
                  {data.recentEnquiries.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`${ADMIN_ROUTES.ENQUIRIES}?id=${item.id}`}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 transition hover:border-blue-300 hover:bg-blue-50/50"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          {!item.isRead && (
                            <span
                              title="Unread"
                              className="h-2 w-2 shrink-0 rounded-full bg-blue-600"
                            />
                          )}
                          <span className="truncate text-sm font-bold text-[#071d38]">
                            {item.name}
                          </span>
                          <span className="truncate text-xs text-slate-500">
                            · {item.service}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <StatusBadge status={item.status} />
                          <span className="text-[11px] text-slate-500">
                            {formatAdminDateTime(item.createdAt)}
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="m-0 text-sm text-slate-500">
                  No enquiries yet.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="m-0 text-base font-extrabold text-[#071d38]">
                  Recent Applications
                </h3>
                <Link
                  to={ADMIN_ROUTES.APPLICATIONS}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  View All <ArrowRight size={14} />
                </Link>
              </div>

              {data.recentApplications?.length ? (
                <ul className="m-0 list-none space-y-2 p-0">
                  {data.recentApplications.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`${ADMIN_ROUTES.APPLICATIONS}?id=${item.id}`}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 transition hover:border-violet-300 hover:bg-violet-50/50"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          {!item.isRead && (
                            <span
                              title="Unread"
                              className="h-2 w-2 shrink-0 rounded-full bg-violet-600"
                            />
                          )}
                          <span className="truncate text-sm font-bold text-[#071d38]">
                            {item.candidate}
                          </span>
                          <span className="truncate text-xs text-slate-500">
                            · {item.role}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <StatusBadge status={item.status} />
                          <span className="text-[11px] text-slate-500">
                            {formatAdminDateTime(item.createdAt)}
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="m-0 text-sm text-slate-500">
                  No applications yet.
                </p>
              )}
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}
