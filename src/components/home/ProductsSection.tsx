import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Fingerprint,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";
import { hrmsModules, logicHrmsInfo } from "../../constants/products";

const moduleIcons: Record<string, typeof Users> = {
  people: Users,
  attendance: Fingerprint,
  shifts: CalendarClock,
  leave: Clock,
  payroll: Wallet,
  locations: Building2,
};

export default function ProductsSection() {
  const [activeId, setActiveId] = useState(hrmsModules[0].id);
  const current =
    hrmsModules.find((m) => m.id === activeId) || hrmsModules[0];

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-gradient-to-br from-[#051a27] via-[#072b3c] to-[#0a4654] py-20 text-white lg:py-24"
    >
      {/* Ambient teal/lime glow */}
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#14b8a6]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[#9ee034]/12 blur-[110px]"
      />

      <div className="section-shell relative">
        {/* Section Heading */}
        <div
          data-reveal
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-dark mb-4">
              <Sparkles size={13} />
              Our Flagship Product
            </span>

            <h2 className="mb-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Logic<span className="text-[#2dd4bf]">HRMS</span> —{" "}
              <span className="text-gradient-brand">
                Simplify HR. Empower your workforce.
              </span>
            </h2>

            <p className="m-0 text-base leading-7 text-slate-300 sm:text-lg">
              {logicHrmsInfo.heroSummary} {logicHrmsInfo.ownerLine}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/products/logichrms" className="btn-lime group">
              Explore LogicHRMS
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href={logicHrmsInfo.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-glass"
            >
              {logicHrmsInfo.websiteDisplay}
              <ArrowUpRight size={16} className="text-[#2dd4bf]" />
            </a>
          </div>
        </div>

        {/* Interactive Product Workspace Mockup */}
        <div
          data-reveal
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
        >
          {/* Left Interactive Mockup Frame */}
          <div className="overflow-hidden rounded-3xl border border-white/18 bg-white text-[#071d38] shadow-[0_30px_90px_rgba(0,0,0,0.4)] lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-12">
              {/* Mockup Sidebar */}
              <div className="bg-[#082436] p-4 text-white sm:col-span-4 sm:p-5">
                <div className="mb-4 flex items-center gap-2 rounded-xl bg-white px-3 py-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0d9488] text-white">
                    <Users size={15} />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-sm font-extrabold leading-none text-[#072b3c]">
                      Logic<span className="text-[#0d9488]">HRMS</span>
                    </span>
                    <span className="block text-[9px] font-semibold text-slate-500">
                      Workforce Suite
                    </span>
                  </div>
                </div>

                <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-widest text-teal-300/70">
                  Workspace
                </p>

                <div
                  className="flex gap-1.5 overflow-x-auto sm:flex-col sm:overflow-visible"
                  role="tablist"
                  aria-label="LogicHRMS modules"
                >
                  {hrmsModules.map((mod) => {
                    const Icon = moduleIcons[mod.id] || Users;
                    const active = mod.id === activeId;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveId(mod.id)}
                        className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition cursor-pointer ${
                          active
                            ? "bg-[#0d9488] text-white shadow-md"
                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Icon size={15} />
                        {mod.tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mockup Canvas */}
              <div
                key={current.id}
                className="animate-lb-fade-up bg-[#f4f9fa] p-5 sm:col-span-8 sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9488]">
                      {current.eyebrow}
                    </span>
                    <h3 className="m-0 text-xl font-extrabold text-[#072b3c]">
                      {current.headline}
                    </h3>
                    <p className="m-0 mt-1 text-xs text-slate-500">
                      Illustrative product dashboard preview
                    </p>
                  </div>
                  <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-700">
                    Live Module
                  </span>
                </div>

                {/* 3 mini cards */}
                <div className="mb-4 grid grid-cols-3 gap-2.5">
                  {current.workspaceStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs"
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0d9488]">
                        {stat.label}
                      </span>
                      <strong className="mt-1 block truncate text-sm font-extrabold text-[#072b3c] sm:text-base">
                        {stat.value}
                      </strong>
                      <span className="block truncate text-[10px] text-slate-500">
                        {stat.note}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Animated bar activity chart */}
                <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#072b3c]">
                      {current.tabLabel} workflow activity
                    </span>
                    <FileSpreadsheet size={15} className="text-[#0d9488]" />
                  </div>
                  <div className="flex h-24 items-end gap-2">
                    {current.bars.map((height, idx) => (
                      <span
                        key={idx}
                        style={{ height: `${height}%` }}
                        className={`flex-1 rounded-t-md transition-all duration-500 ${
                          idx % 2 === 0 ? "bg-[#0d9488]" : "bg-[#7dd3c8]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Highlights Column */}
          <div className="lg:col-span-4 space-y-5">
            <div
              key={`info-${current.id}`}
              className="animate-lb-fade-up rounded-3xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-xl"
            >
              <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-[#9ee034]">
                {current.calloutTitle}
              </span>
              <p className="mb-4 text-sm leading-6 text-slate-200">
                {current.summary}
              </p>

              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {current.features.slice(0, 4).map((feat) => (
                  <li
                    key={feat.number}
                    className="flex items-start gap-2.5 text-sm font-medium text-white"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-[#9ee034]"
                    />
                    <span>{feat.title}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  to="/contact?service=LogicHRMS%20Demo"
                  className="btn-lime w-full justify-center"
                >
                  Request a Personalized Demo
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <p className="m-0 px-2 text-xs leading-5 text-slate-400">
              Ideal for IT teams, schools &amp; coaching institutes,
              manufacturing, retail, staffing firms &amp; healthcare SMEs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
