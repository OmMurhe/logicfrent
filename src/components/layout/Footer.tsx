import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../../constants/company";
import { services } from "../../constants/services";

export default function Footer() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback ignored safely
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#041020] text-slate-300">
      {/* Top gradient accent hairline */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#1656d9] via-[#06b6d4] to-[#9ee034]"
      />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-[#06b6d4]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-[#9ee034]/10 blur-[100px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-12">
        {/* Company Info */}
        <div className="lg:col-span-4">
          <Link
            to="/"
            className="mb-5 inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-lg transition-transform hover:scale-[1.02]"
          >
            <img
              src="/assets/logicbridge-full-logo-cropped.png"
              alt={company.name}
              className="h-10 w-auto object-contain"
            />
          </Link>

          <p className="max-w-sm text-sm leading-7 text-slate-400">
            Logicbridge Private Limited delivers software development, QA, data
            analytics, cybersecurity and digital growth solutions engineered for
            real business outcomes.
          </p>

          <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-[#9ee034] animate-lb-pulse-dot" />
            Accepting new project enquiries
          </div>
        </div>

        {/* Services */}
        <div className="lg:col-span-3">
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
            Services
          </h3>

          <div className="grid grid-cols-1 gap-2.5 text-sm">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="group inline-flex w-fit items-center gap-1.5 text-slate-400 transition-colors hover:text-[#9ee034]"
              >
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  {service.title}
                </span>
                <ArrowUpRight
                  size={13}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
            Explore
          </h3>

          <div className="flex flex-col gap-2.5 text-sm">
            {[
              { label: "Home", to: "/" },
              { label: "All Services", to: "/services" },
              { label: "LogicHRMS", to: "/products/logichrms" },
              { label: "Our Approach", to: "/#approach" },
              { label: "About Us", to: "/#leadership" },
              { label: "Careers", to: "/careers" },
              { label: "Contact Us", to: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group inline-flex w-fit items-center gap-1.5 text-slate-400 transition-colors hover:text-[#9ee034]"
              >
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
            Connect
          </h3>

          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-start gap-2.5 text-slate-400">
              <MapPin size={16} className="mt-1 shrink-0 text-[#06b6d4]" />
              <p className="m-0 leading-6">{company.address}</p>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <a
                href={`mailto:${company.hrEmail}`}
                className="flex min-w-0 items-center gap-2 text-slate-200 hover:text-[#9ee034]"
              >
                <Mail size={15} className="shrink-0 text-[#9ee034]" />
                <span className="truncate">{company.hrEmail}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("hr", company.hrEmail)}
                aria-label="Copy HR email"
                className="shrink-0 rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                {copiedKey === "hr" ? (
                  <Check size={14} className="text-[#9ee034]" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <a
                href={`tel:+91${company.phone}`}
                className="flex min-w-0 items-center gap-2 text-slate-200 hover:text-[#9ee034]"
              >
                <Phone size={15} className="shrink-0 text-[#06b6d4]" />
                <span>+91 {company.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("phone", `+91 ${company.phone}`)}
                aria-label="Copy phone number"
                className="shrink-0 rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                {copiedKey === "phone" ? (
                  <Check size={14} className="text-[#9ee034]" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-slate-500 sm:flex-row">
          <p className="m-0">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/admin/login"
              className="transition-colors hover:text-[#9ee034]"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
