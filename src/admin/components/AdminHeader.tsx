import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Globe,
  HardDrive,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  ScrollText,
  Search,
  ShieldCheck,
  UserCog,
  X,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAdminAuth } from "../context/AdminAuthContext";
import { ADMIN_ROUTES } from "../admin.constants";

interface AdminHeaderProps {
  onMenuClick: () => void;
}

interface PageMetaItem {
  title: string;
  shortLabel: string;
  subtitle: string;
  icon: typeof LayoutDashboard;
  badgeColor: string;
}

const pageMeta: Record<string, PageMetaItem> = {
  [ADMIN_ROUTES.DASHBOARD]: {
    title: "Dashboard",
    shortLabel: "Overview",
    subtitle: "Business overview & pipeline analytics",
    icon: LayoutDashboard,
    badgeColor: "from-[#071d38] to-[#1656d9] text-[#9ee034]",
  },
  [ADMIN_ROUTES.ENQUIRIES]: {
    title: "Contact Enquiries",
    shortLabel: "Enquiries",
    subtitle: "Review leads and update enquiry status",
    icon: Mail,
    badgeColor: "from-[#071d38] to-[#0284c7] text-[#9ee034]",
  },
  [ADMIN_ROUTES.APPLICATIONS]: {
    title: "Career Applications",
    shortLabel: "Applications",
    subtitle: "Screen candidates and download resumes",
    icon: BriefcaseBusiness,
    badgeColor: "from-[#071d38] to-violet-600 text-[#9ee034]",
  },
  [ADMIN_ROUTES.AUDIT_LOGS]: {
    title: "Audit Logs",
    shortLabel: "Audit Logs",
    subtitle: "Administrative activity trail",
    icon: ScrollText,
    badgeColor: "from-[#071d38] to-slate-700 text-[#9ee034]",
  },
  [ADMIN_ROUTES.STORAGE]: {
    title: "Storage Maintenance",
    shortLabel: "Storage",
    subtitle: "Resume storage health & cleanup",
    icon: HardDrive,
    badgeColor: "from-[#071d38] to-emerald-600 text-[#9ee034]",
  },
  [ADMIN_ROUTES.PROFILE]: {
    title: "Account Profile",
    shortLabel: "Profile",
    subtitle: "Your details and password security",
    icon: UserCog,
    badgeColor: "from-[#071d38] to-cyan-600 text-[#9ee034]",
  },
};

const quickNavItems = [
  {
    label: "Dashboard",
    description: "KPI overview, trends & recent activity",
    to: ADMIN_ROUTES.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    label: "Contact Enquiries",
    description: "Manage customer leads & status updates",
    to: ADMIN_ROUTES.ENQUIRIES,
    icon: Mail,
  },
  {
    label: "Career Applications",
    description: "Review candidates & download resumes",
    to: ADMIN_ROUTES.APPLICATIONS,
    icon: BriefcaseBusiness,
  },
  {
    label: "Audit Logs",
    description: "Inspect administrative actions history",
    to: ADMIN_ROUTES.AUDIT_LOGS,
    icon: ScrollText,
  },
  {
    label: "Storage Maintenance",
    description: "Check resume files & clean orphans",
    to: ADMIN_ROUTES.STORAGE,
    icon: HardDrive,
  },
  {
    label: "Account Profile",
    description: "Update profile details & password",
    to: ADMIN_ROUTES.PROFILE,
    icon: UserCog,
  },
  {
    label: "View Live Website",
    description: "Open public LogicBridge site",
    to: "/",
    icon: Globe,
  },
];

function getInitials(name?: string) {
  if (!name) return "AD";
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}

export default function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const { user, logout } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [todayLabel, setTodayLabel] = useState("");

  const profileRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const meta = pageMeta[location.pathname] || {
    title: "Admin Panel",
    shortLabel: "Workspace",
    subtitle: "LogicBridge Administration",
    icon: ShieldCheck,
    badgeColor: "from-[#071d38] to-[#1656d9] text-[#9ee034]",
  };
  const PageIcon = meta.icon;

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return quickNavItems;
    return quickNavItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setMenuOpen(false);
    setCommandOpen(false);
    setQuery("");
  }, [location.pathname]);

  useEffect(() => {
    setTodayLabel(
      new Date().toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })
    );
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMouseDown = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
        setMenuOpen(false);
      } else if (event.key === "Escape") {
        setCommandOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (commandOpen) {
      setActiveIndex(0);
      window.setTimeout(() => searchInputRef.current?.focus(), 20);
    } else {
      setQuery("");
    }
  }, [commandOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function handleLogout() {
    setMenuOpen(false);
    logout();
    navigate(ADMIN_ROUTES.LOGIN, { replace: true });
  }

  function handleSelectRoute(to: string) {
    setCommandOpen(false);
    setQuery("");
    navigate(to);
  }

  return (
    <>
      <header
        className={`sticky top-0 z-30 transition-all duration-200 ${
          scrolled
            ? "border-b border-slate-200/90 bg-white/92 shadow-[0_10px_30px_rgba(4,16,32,0.08)] backdrop-blur-xl"
            : "border-b border-slate-200/75 bg-white/90 backdrop-blur-lg"
        }`}
      >
        {/* Crisp LogicBridge brand hairline */}
        <div
          aria-hidden="true"
          className="h-[2.5px] w-full bg-gradient-to-r from-[#1656d9] via-[#06b6d4] to-[#9ee034]"
        />

        <div className="flex h-[74px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Menu trigger + Page icon badge + Breadcrumb & title */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={onMenuClick}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-xs transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 lg:hidden cursor-pointer"
            >
              <Menu size={20} />
            </button>

            <div
              aria-hidden="true"
              className={`hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br shadow-sm sm:flex ${meta.badgeColor}`}
            >
              <PageIcon size={19} />
            </div>

            <div className="min-w-0">
              <div className="hidden items-center gap-1 text-[11px] font-semibold text-slate-400 sm:flex">
                <Link
                  to={ADMIN_ROUTES.DASHBOARD}
                  className="transition hover:text-blue-600"
                >
                  Admin
                </Link>
                <ChevronRight size={12} />
                <span className="text-slate-600">{meta.shortLabel}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <h1 className="m-0 truncate text-lg font-extrabold leading-tight tracking-tight text-[#071d38] sm:text-[1.2rem]">
                  {meta.title}
                </h1>
                <span className="hidden max-w-[260px] truncate border-l border-slate-200 pl-2.5 text-xs font-medium text-slate-500 xl:inline">
                  {meta.subtitle}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Quick jump + Date + Status + Profile Dropdown */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {/* Quick Jump Command Palette Trigger */}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setCommandOpen(true);
              }}
              aria-label="Open quick navigation"
              className="group inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200/90 bg-slate-50/90 px-3 text-xs font-semibold text-slate-500 transition hover:border-blue-300 hover:bg-white hover:text-[#071d38] hover:shadow-xs sm:w-44 sm:justify-between md:w-52 cursor-pointer"
            >
              <span className="flex items-center gap-2 truncate">
                <Search
                  size={15}
                  className="shrink-0 text-slate-400 transition group-hover:text-blue-600"
                />
                <span className="hidden sm:inline">Quick jump...</span>
              </span>
              <kbd className="hidden rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[10px] font-bold text-slate-400 shadow-[0_1px_0_rgba(0,0,0,0.04)] sm:inline-block">
                Ctrl K
              </kbd>
            </button>

            {/* Date pill */}
            {todayLabel && (
              <div className="hidden h-10 items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3 text-xs font-semibold text-slate-600 2xl:inline-flex">
                <CalendarDays size={14} className="text-blue-600" />
                {todayLabel}
              </div>
            )}

            {/* Live Status Pill */}
            <div className="hidden h-10 items-center gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/90 px-3 text-xs font-bold text-emerald-700 xl:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-lb-pulse-dot" />
              Live
            </div>

            <div className="hidden h-7 w-px bg-slate-200 sm:block" />

            {/* Interactive Admin Account Dropdown */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label="Open account menu"
                className={`flex h-10 items-center gap-2.5 rounded-xl border px-1.5 pr-2.5 transition cursor-pointer ${
                  menuOpen
                    ? "border-blue-300 bg-blue-50/70 shadow-xs"
                    : "border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#071d38] to-[#1656d9] text-[11px] font-extrabold text-[#9ee034] shadow-xs">
                  {getInitials(user?.fullName)}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"
                  />
                </div>

                <div className="hidden text-left md:block">
                  <p className="m-0 max-w-[130px] truncate text-xs font-bold leading-tight text-[#071d38]">
                    {user?.fullName || "Admin"}
                  </p>
                  <p className="m-0 text-[10px] font-medium leading-tight text-slate-500">
                    {user?.role || "Administrator"}
                  </p>
                </div>

                <ChevronDown
                  size={15}
                  className={`hidden text-slate-400 transition-transform duration-200 sm:block ${
                    menuOpen ? "rotate-180 text-blue-600" : ""
                  }`}
                />
              </button>

              {/* Dropdown Panel */}
              {menuOpen && (
                <div
                  role="menu"
                  className="animate-lb-fade-up absolute right-0 top-full mt-2.5 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_22px_55px_rgba(4,16,32,0.16)]"
                >
                  <div className="border-b border-slate-100 bg-gradient-to-br from-[#041020] to-[#0b2f57] p-4 text-white">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9ee034] text-sm font-extrabold text-[#041020]">
                        {getInitials(user?.fullName)}
                      </div>
                      <div className="min-w-0">
                        <p className="m-0 truncate text-sm font-extrabold text-white">
                          {user?.fullName || "Administrator"}
                        </p>
                        <p className="m-0 truncate text-[11px] text-slate-300">
                          {user?.email || "admin@logicbridgesoftware.com"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-1.5">
                    <Link
                      to={ADMIN_ROUTES.PROFILE}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#071d38]"
                    >
                      <UserCog size={16} className="text-blue-600" />
                      Account Profile
                    </Link>

                    <Link
                      to={ADMIN_ROUTES.AUDIT_LOGS}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#071d38]"
                    >
                      <ScrollText size={16} className="text-slate-500" />
                      Audit Logs
                    </Link>

                    <Link
                      to="/"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#071d38]"
                    >
                      <Globe size={16} className="text-emerald-600" />
                      View Live Website
                    </Link>
                  </div>

                  <div className="border-t border-slate-100 p-1.5">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-bold text-rose-600 transition hover:bg-rose-50 cursor-pointer"
                    >
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Quick Jump Command Palette Overlay */}
      {commandOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#041020]/55 px-4 pt-[12vh] backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-lb-fade-up w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_90px_rgba(4,16,32,0.35)]"
          >
            <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
              <Search size={18} className="shrink-0 text-blue-600" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((i) =>
                      filteredItems.length ? (i + 1) % filteredItems.length : 0
                    );
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((i) =>
                      filteredItems.length
                        ? (i - 1 + filteredItems.length) % filteredItems.length
                        : 0
                    );
                  } else if (e.key === "Enter" && filteredItems[activeIndex]) {
                    e.preventDefault();
                    handleSelectRoute(filteredItems[activeIndex].to);
                  }
                }}
                placeholder="Jump to page or action..."
                className="w-full border-0 bg-transparent text-sm font-medium text-[#071d38] placeholder-slate-400 outline-none"
              />
              <button
                type="button"
                aria-label="Close quick navigation"
                onClick={() => setCommandOpen(false)}
                className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  No matching pages found.
                </p>
              ) : (
                filteredItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  const isCurrent = location.pathname === item.to;

                  return (
                    <button
                      key={item.to}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelectRoute(item.to)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                        isActive
                          ? "bg-[#071d38] text-white"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            isActive
                              ? "bg-[#9ee034] text-[#041020]"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          <Icon size={17} />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-2 text-sm font-bold">
                            <span className="truncate">{item.label}</span>
                            {isCurrent && (
                              <span
                                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                  isActive
                                    ? "bg-white/15 text-[#9ee034]"
                                    : "bg-blue-50 text-blue-700"
                                }`}
                              >
                                Current
                              </span>
                            )}
                          </span>
                          <span
                            className={`block truncate text-xs ${
                              isActive ? "text-slate-300" : "text-slate-500"
                            }`}
                          >
                            {item.description}
                          </span>
                        </span>
                      </span>

                      <ArrowRight
                        size={15}
                        className={`shrink-0 ${
                          isActive ? "text-[#9ee034]" : "text-slate-300"
                        }`}
                      />
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 text-[11px] font-medium text-slate-500">
              <span>Use ↑↓ to navigate · Enter to open</span>
              <span>Esc to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
