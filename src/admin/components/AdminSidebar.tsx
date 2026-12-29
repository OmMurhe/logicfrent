import {
  ArrowUpRight,
  BriefcaseBusiness,
  Globe,
  HardDrive,
  LayoutDashboard,
  Mail,
  ScrollText,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { ADMIN_ROUTES } from "../admin.constants";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  {
    label: "Dashboard",
    description: "Overview & metrics",
    path: ADMIN_ROUTES.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    label: "Contact Enquiries",
    description: "Leads & messages",
    path: ADMIN_ROUTES.ENQUIRIES,
    icon: Mail,
  },
  {
    label: "Career Applications",
    description: "Candidates & resumes",
    path: ADMIN_ROUTES.APPLICATIONS,
    icon: BriefcaseBusiness,
  },
  {
    label: "Audit Logs",
    description: "Security & activity",
    path: ADMIN_ROUTES.AUDIT_LOGS,
    icon: ScrollText,
  },
  {
    label: "Storage",
    description: "Resume file cleanup",
    path: ADMIN_ROUTES.STORAGE,
    icon: HardDrive,
  },
  {
    label: "Account Profile",
    description: "Password & details",
    path: ADMIN_ROUTES.PROFILE,
    icon: UserRound,
  },
];

export default function AdminSidebar({
  isOpen,
  onClose,
}: AdminSidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-[#041020]/60 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 flex w-64 flex-col overflow-hidden bg-gradient-to-b from-[#041020] via-[#071d38] to-[#082647] text-white shadow-2xl transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Ambient sidebar glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#06b6d4]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 bottom-10 h-44 w-44 rounded-full bg-[#9ee034]/10 blur-3xl"
        />

        {/* Brand */}
        <div className="relative flex h-20 items-center justify-between gap-3 border-b border-white/10 px-4">
          <Link
            to={ADMIN_ROUTES.DASHBOARD}
            onClick={onClose}
            className="flex min-w-0 flex-1 items-center gap-2.5"
          >
            <div className="flex h-10 shrink-0 items-center rounded-xl bg-white px-2.5 py-1 shadow-md">
              <img
                src="/assets/logicbridge-full-logo-cropped.png"
                alt="LogicBridge"
                className="h-6 w-auto object-contain"
              />
            </div>
            <span className="truncate rounded-md border border-[#9ee034]/35 bg-[#9ee034]/15 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#9ee034]">
              Admin
            </span>
          </Link>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="relative flex-1 space-y-1.5 overflow-y-auto px-3 py-6">
          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Workspace
          </p>

          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-white/12 text-white shadow-[0_8px_22px_rgba(0,0,0,0.2)] ring-1 ring-white/15"
                      : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-2.5 left-0 w-1 rounded-r-full bg-[#9ee034]"
                      />
                    )}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isActive
                          ? "bg-[#9ee034] text-[#041020]"
                          : "bg-white/[0.07] text-slate-300 group-hover:bg-white/12 group-hover:text-white"
                      }`}
                    >
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate leading-tight">
                        {item.label}
                      </span>
                      <span
                        className={`block truncate text-[11px] font-normal ${
                          isActive ? "text-slate-300" : "text-slate-400"
                        }`}
                      >
                        {item.description}
                      </span>
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Card */}
        <div className="relative border-t border-white/10 p-4 space-y-3">
          <Link
            to="/"
            className="group flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-[#9ee034]/40 hover:bg-white/10 hover:text-white"
          >
            <span className="flex items-center gap-2.5">
              <Globe size={17} className="text-[#06b6d4]" />
              View Live Site
            </span>
            <ArrowUpRight
              size={15}
              className="text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9ee034]"
            />
          </Link>

          <div className="flex items-center gap-2 px-1.5 text-[11px] text-slate-400">
            <ShieldCheck size={14} className="shrink-0 text-[#9ee034]" />
            <span className="truncate">Secured Admin Session</span>
          </div>
        </div>
      </aside>
    </>
  );
}
