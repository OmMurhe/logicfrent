import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Database,
  Kanban,
  LogIn,
  Megaphone,
  Menu,
  ShieldCheck,
  Smartphone,
  TestTube2,
  Users,
  X,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { services } from "../../constants/services";

const serviceIcons: Record<string, typeof Code2> = {
  application: Code2,
  qa: TestTube2,
  project: Kanban,
  analytics: Database,
  marketing: Megaphone,
  staffing: Users,
  security: ShieldCheck,
  mobile: Smartphone,
};

const serviceTaglines: Record<string, string> = {
  application: "Web portals, APIs & custom software",
  qa: "Manual, automated & regression checks",
  project: "Sprint delivery & stakeholder clarity",
  analytics: "Dashboards, pipelines & KPI reports",
  marketing: "SEO, campaigns & lead workflows",
  staffing: "Skilled tech talent on demand",
  security: "Reviews, controls & safe releases",
  mobile: "Android & iOS app experiences",
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 18);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-3 py-2 text-[14.5px] font-semibold transition-colors rounded-lg ${
      isActive
        ? "text-blue-700 bg-blue-50/80"
        : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/80"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/88 shadow-[0_10px_30px_rgba(4,16,32,0.08)] backdrop-blur-xl"
          : "border-b border-slate-200/60 bg-white/95 backdrop-blur-md"
      }`}
    >
      {/* Reading / scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#06b6d4] via-[#1656d9] to-[#9ee034] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.02]"
        >
          <img
            src="/assets/logicbridge-full-logo-cropped.png"
            alt="LogicBridge Private Limited"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          {/* Interactive Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[14.5px] font-semibold transition-colors ${
                pathname.startsWith("/services")
                  ? "bg-blue-50/80 text-blue-700"
                  : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-950"
              }`}
            >
              Services
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-blue-600" : ""
                }`}
              />
            </button>

            <div
              className={`absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                servicesOpen
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-2 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-[0_24px_60px_rgba(4,16,32,0.16)]">
                <div className="grid grid-cols-2 gap-1.5">
                  {services.map((service) => {
                    const Icon = serviceIcons[service.id] || Code2;
                    return (
                      <Link
                        key={service.id}
                        to={`/services/${service.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition-all hover:bg-slate-50"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-emerald-50 text-blue-700 ring-1 ring-blue-100 transition-all group-hover:from-[#071d38] group-hover:to-[#1656d9] group-hover:text-[#9ee034] group-hover:ring-transparent">
                          <Icon size={17} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-bold text-slate-900 group-hover:text-blue-700">
                            {service.title}
                          </span>
                          <span className="block truncate text-xs text-slate-500">
                            {serviceTaglines[service.id]}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-slate-100 px-3 pb-1 pt-3">
                  <span className="text-xs font-medium text-slate-500">
                    End-to-end delivery across 8 core capabilities
                  </span>
                  <Link
                    to="/services"
                    onClick={() => setServicesOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900"
                  >
                    Explore All Services
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <NavLink to="/products/logichrms" className={navLinkClass}>
            Products
          </NavLink>

          <Link
            to="/#approach"
            className="rounded-lg px-3 py-2 text-[14.5px] font-semibold text-slate-700 transition-colors hover:bg-slate-100/80 hover:text-slate-950"
          >
            Approach
          </Link>

          <Link
            to="/#leadership"
            className="rounded-lg px-3 py-2 text-[14.5px] font-semibold text-slate-700 transition-colors hover:bg-slate-100/80 hover:text-slate-950"
          >
            About
          </Link>

          <NavLink to="/careers" className={navLinkClass}>
            Careers
          </NavLink>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#071d38] via-[#0f3460] to-[#1656d9] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(7,29,56,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(22,86,217,0.3)]"
          >
            Start a Project
            <ArrowRight
              size={15}
              className="text-[#9ee034] transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-[#071d38] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
          >
            <LogIn size={15} className="text-blue-600" />
            Login
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 md:hidden ${
          open ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <div className="flex flex-col gap-1 overflow-y-auto px-5 py-4">
          <NavLink
            to="/"
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                isActive ? "bg-blue-50 text-blue-700" : "text-slate-700"
              }`
            }
          >
            Home
          </NavLink>

          <button
            type="button"
            onClick={() => setMobileServicesOpen((prev) => !prev)}
            className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Services
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${
                mobileServicesOpen ? "rotate-180 text-blue-600" : ""
              }`}
            />
          </button>

          {mobileServicesOpen && (
            <div className="ml-3 flex flex-col gap-1 border-l-2 border-slate-200 pl-3 py-1">
              <Link
                to="/services"
                onClick={() => setOpen(false)}
                className="rounded-lg px-2.5 py-1.5 text-sm font-bold text-blue-700"
              >
                All Services Overview
              </Link>
              {services.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/${service.slug}`}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          )}

          <NavLink
            to="/products/logichrms"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                isActive ? "bg-blue-50 text-blue-700" : "text-slate-700"
              }`
            }
          >
            Products (LogicHRMS)
          </NavLink>

          <Link
            to="/#approach"
            onClick={() => setOpen(false)}
            className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Approach
          </Link>

          <Link
            to="/#leadership"
            onClick={() => setOpen(false)}
            className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            About
          </Link>

          <NavLink
            to="/careers"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                isActive ? "bg-blue-50 text-blue-700" : "text-slate-700"
              }`
            }
          >
            Careers
          </NavLink>

          <div className="mt-3 grid grid-cols-1 gap-2">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#071d38] to-[#1656d9] px-5 py-3 text-sm font-bold text-white"
            >
              Start a Project
              <ArrowRight size={15} className="text-[#9ee034]" />
            </Link>

            <Link
              to="/admin/login"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#071d38] hover:bg-blue-50 hover:text-blue-700"
            >
              <LogIn size={15} className="text-blue-600" />
              Login
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
