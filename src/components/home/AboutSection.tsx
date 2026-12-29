import { useState } from "react";
import {
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { asset } from "../../shared";
import { company } from "../../constants/company";
import { services } from "../../constants/services";
import SpotlightCard from "../common/SpotlightCard";

export default function AboutSection() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore safely
    }
  };

  return (
    <section id="leadership" className="bg-white py-20 lg:py-24">
      <div className="section-shell">
        <div data-reveal className="mb-12 max-w-3xl">
          <span className="eyebrow-pill eyebrow-pill-light mb-4">
            About Logicbridge
          </span>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight text-[#071d38] sm:text-4xl lg:text-5xl">
            Technology delivery that stays practical, transparent and
            business-first.
          </h2>
          <p className="m-0 text-base leading-7 text-slate-600 sm:text-lg">
            Logicbridge Private Limited helps businesses convert ideas into
            reliable digital products through planning, engineering, testing,
            analytics, security and marketing support.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          data-reveal
          className="grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {/* Main Profile Card */}
          <SpotlightCard className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_14px_40px_rgba(7,21,38,0.06)] lg:col-span-7 lg:row-span-2">
            <div className="relative h-64 overflow-hidden sm:h-72">
              <img
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                src={asset("photos/digital-workspace.jpg")}
                alt="Digital product workspace"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041020]/70 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#071d38] backdrop-blur-md">
                <Sparkles size={13} className="text-emerald-600" />
                Company Profile
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="mb-3 text-2xl font-extrabold text-[#071d38] sm:text-3xl">
                  End-to-end technology execution from one dependable team.
                </h3>

                <p className="mb-6 text-base leading-7 text-slate-600">
                  We work with growing businesses that need clear communication,
                  disciplined delivery and systems that can scale. Our delivery
                  model combines product thinking, modern development, QA,
                  analytics and security so each project moves from concept to
                  launch with fewer surprises.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {services.map((service) => (
                  <Link
                    key={service.id}
                    to={`/services/${service.slug}`}
                    className="rounded-full border border-blue-100 bg-blue-50/80 px-3.5 py-1.5 text-xs font-bold text-blue-800 transition hover:border-blue-300 hover:bg-blue-600 hover:text-white"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Why teams choose us */}
          <SpotlightCard className="rounded-3xl border border-slate-200 bg-[#f4f8fc] p-6 sm:p-7 lg:col-span-5">
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-wider text-blue-600">
              Why teams choose us
            </span>
            <h3 className="mb-3 text-2xl font-extrabold text-[#071d38]">
              Focused delivery, not unnecessary complexity.
            </h3>
            <p className="mb-4 text-sm leading-6 text-slate-600">
              Our team keeps requirements clear, progress visible and quality
              checks active through the project lifecycle—for both greenfield
              builds and existing system improvements.
            </p>
            <p className="m-0 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs font-medium leading-5 text-slate-700">
              <strong className="text-[#071d38]">Best fit:</strong> business
              websites, internal portals, mobile apps, dashboards, automation
              workflows, QA support, digital campaigns and managed IT delivery.
            </p>
          </SpotlightCard>

          {/* Location + Quick Contact side-by-side */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5">
            <SpotlightCard
              variant="dark"
              className="rounded-3xl border border-[#0f3460] bg-gradient-to-br from-[#071d38] to-[#0f3f69] p-6 text-white shadow-[0_14px_34px_rgba(7,29,56,0.2)]"
            >
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#9ee034]">
                <MapPin size={19} />
              </span>
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#22d3ee]">
                Registered Office
              </span>
              <h3 className="mb-2 text-lg font-extrabold text-white">
                Aurangabad, MH
              </h3>
              <p className="m-0 text-xs leading-5 text-slate-300">
                {company.address}
              </p>
            </SpotlightCard>

            <SpotlightCard className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_30px_rgba(7,21,38,0.06)]">
              <div>
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Globe size={19} />
                </span>
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-blue-600">
                  Quick Connect
                </span>
                <h3 className="mb-3 truncate text-base font-extrabold text-[#071d38]">
                  {company.website}
                </h3>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => copyText("hr", company.hrEmail)}
                  className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <Mail size={13} className="shrink-0 text-blue-600" />
                    <span className="truncate">{company.hrEmail}</span>
                  </span>
                  {copied === "hr" ? (
                    <Check size={13} className="shrink-0 text-emerald-600" />
                  ) : (
                    <Copy size={13} className="shrink-0 text-slate-400" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyText("phone", `+91 ${company.phone}`)}
                  className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <Phone size={13} className="shrink-0 text-emerald-600" />
                    +91 {company.phone}
                  </span>
                  {copied === "phone" ? (
                    <Check size={13} className="shrink-0 text-emerald-600" />
                  ) : (
                    <Copy size={13} className="shrink-0 text-slate-400" />
                  )}
                </button>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
