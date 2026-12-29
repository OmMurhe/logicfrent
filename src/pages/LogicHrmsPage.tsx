import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Clock,
  Fingerprint,
  Loader2,
  Mail,
  Phone,
  Send,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";
import { asset, readApiResponse } from "../shared";
import { company } from "../constants/company";
import {
  hrmsCommercialModules,
  hrmsImplementationSteps,
  hrmsIndustries,
  hrmsModules,
  logicHrmsInfo,
  platformHighlights,
} from "../constants/products";
import SpotlightCard from "../components/common/SpotlightCard";

const moduleIcons: Record<string, typeof Users> = {
  people: Users,
  attendance: Fingerprint,
  shifts: CalendarClock,
  leave: Clock,
  payroll: Wallet,
  locations: Building2,
};

export default function LogicHrmsPage() {
  const [activeModId, setActiveModId] = useState(hrmsModules[0].id);
  const current =
    hrmsModules.find((m) => m.id === activeModId) || hrmsModules[0];

  const [demoForm, setDemoForm] = useState({
    name: "",
    email: "",
    company: "",
    employees: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const updateField = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setDemoForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitDemo = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatusType("loading");
    setStatus("Submitting your demo request...");

    try {
      const details = [
        demoForm.employees
          ? `Team size: ${demoForm.employees}`
          : "Team size: Not specified",
        demoForm.message.trim(),
      ]
        .filter(Boolean)
        .join("\n\n");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: demoForm.name,
          email: demoForm.email,
          company: demoForm.company,
          service: "LogicHRMS Demo",
          message: details,
        }),
      });

      const result = await readApiResponse(response);
      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Unable to submit demo request.");
      }

      setStatusType("success");
      setStatus(
        result.message ||
          "Demo request submitted! Our team will reach out shortly."
      );
      setDemoForm({
        name: "",
        email: "",
        company: "",
        employees: "",
        message: "",
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to submit demo request.";
      setStatusType("error");
      setStatus(`${message} You can also email ${company.hrEmail}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* 01 / HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04141f] via-[#072b3c] to-[#0a4c57] py-16 text-white lg:py-22">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[440px] w-[440px] rounded-full bg-[#14b8a6]/25 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[#9ee034]/12 blur-[110px]"
        />

        <div className="section-shell relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-teal-100/80"
            >
              <Link to="/" className="hover:text-[#9ee034]">
                Home
              </Link>
              <ChevronRight size={14} className="text-teal-300/50" />
              <span className="text-[#9ee034]">LogicHRMS</span>
            </nav>

            {/* Product Brand Pill */}
            <div className="mb-6 inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-2.5 shadow-xl">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#072b3c] to-[#0d9488] text-white">
                <Users size={19} />
              </span>
              <div>
                <span className="block text-lg font-extrabold leading-none text-[#072b3c]">
                  Logic<span className="text-[#0d9488]">HRMS</span>
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold tracking-wide text-slate-500">
                  {logicHrmsInfo.tagline}
                </span>
              </div>
            </div>

            <span className="eyebrow-pill eyebrow-pill-dark mb-4 ml-0 flex w-fit">
              <Sparkles size={13} />
              Workforce Management / Product Overview
            </span>

            <h1 className="mb-5 text-4xl font-extrabold leading-[1.06] text-white sm:text-5xl lg:text-[3.5rem]">
              {logicHrmsInfo.heroHeadline}
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-7 text-teal-50/85">
              {logicHrmsInfo.heroSummary} {logicHrmsInfo.ownerLine}.
            </p>

            <div className="flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("request-demo")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="btn-lime group"
              >
                Request Personalized Demo
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <a
                href={logicHrmsInfo.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-glass"
              >
                Visit {logicHrmsInfo.websiteDisplay}
                <ArrowUpRight size={16} className="text-[#2dd4bf]" />
              </a>
            </div>
          </div>

          {/* Right Illustrative Workspace Frame */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-white text-[#072b3c] shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <img
                src={asset("photos/team-engineering.jpg")}
                alt="Connected people operations"
                className="h-44 w-full object-cover"
              />
              <div className="bg-[#f4f9fa] p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9488]">
                  Workforce Overview
                </span>
                <h2 className="mb-3 mt-1 text-xl font-extrabold text-[#072b3c]">
                  One connected workspace
                </h2>
                <div className="mb-4 grid grid-cols-3 gap-2">
                  {[
                    ["People", "Employee records"],
                    ["Time", "Attendance"],
                    ["Pay", "Payroll inputs"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-xl border border-slate-200 bg-white p-2.5"
                    >
                      <strong className="block text-sm font-extrabold text-[#0d9488]">
                        {k}
                      </strong>
                      <span className="block text-[10px] text-slate-500">
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex h-16 items-end gap-1.5 rounded-xl border border-slate-200 bg-white p-3">
                  {[42, 68, 52, 86, 58, 76, 48, 90, 72, 82].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`flex-1 rounded-t-sm ${
                        i % 2 === 0 ? "bg-[#0d9488]" : "bg-[#7dd3c8]"
                      }`}
                    />
                  ))}
                </div>
                <p className="mb-0 mt-2.5 text-[10px] text-slate-400">
                  Illustrative product preview; not an actual screenshot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / PLATFORM HIGHLIGHTS */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              01 / Platform
            </span>
            <h2 className="mb-3 text-3xl font-extrabold text-[#072b3c] sm:text-4xl">
              One workspace. Connected operations.
            </h2>
            <p className="m-0 text-base text-slate-600">
              Bring routine people operations together and give HR teams,
              managers and employees a clearer view of their work.
            </p>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {platformHighlights.map((item) => (
              <SpotlightCard
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-md"
              >
                <span className="mb-4 inline-flex h-8 w-10 items-center justify-center rounded-lg bg-teal-50 text-xs font-extrabold text-[#0d9488]">
                  {item.number}
                </span>
                <h3 className="mb-2 text-lg font-extrabold text-[#072b3c]">
                  {item.title}
                </h3>
                <p className="m-0 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </SpotlightCard>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[#072b3c] px-6 py-5 text-white">
            <strong className="block text-base font-extrabold text-[#9ee034]">
              Built for growing teams
            </strong>
            <p className="m-0 mt-1 text-sm text-teal-50/85">
              Start with the modules your organization needs and confirm
              configuration during the demo.
            </p>
          </div>
        </div>
      </section>

      {/* 03 / INTERACTIVE MODULE DEEP-DIVE (Brochure pages 3–8) */}
      <section className="bg-white py-16 lg:py-22">
        <div className="section-shell">
          <div data-reveal className="mb-8 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              Explore Modules
            </span>
            <h2 className="mb-3 text-3xl font-extrabold text-[#072b3c] sm:text-4xl">
              Every HR workflow, organized cleanly.
            </h2>
            <p className="m-0 text-base text-slate-600">
              Select a module below to explore its capabilities in detail.
            </p>
          </div>

          {/* Module Selector Tabs */}
          <div
            className="mb-8 flex flex-wrap gap-2.5"
            role="tablist"
            aria-label="LogicHRMS detailed modules"
          >
            {hrmsModules.map((mod) => {
              const Icon = moduleIcons[mod.id] || Users;
              const isSelected = mod.id === activeModId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveModId(mod.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition cursor-pointer ${
                    isSelected
                      ? "border-[#072b3c] bg-[#072b3c] text-white shadow-md"
                      : "border-slate-200 bg-[#f4f8fc] text-slate-700 hover:border-teal-400 hover:bg-teal-50 hover:text-[#072b3c]"
                  }`}
                >
                  <Icon
                    size={15}
                    className={isSelected ? "text-[#9ee034]" : "text-[#0d9488]"}
                  />
                  {mod.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Selected Module Content */}
          <div
            key={current.id}
            className="animate-lb-fade-up grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 space-y-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#f4f9fa] shadow-sm">
                <img
                  src={asset(current.image)}
                  alt={current.headline}
                  className="h-56 w-full object-cover"
                />
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
                    {current.eyebrow}
                  </span>
                  <h3 className="mb-2 mt-1 text-2xl font-extrabold text-[#072b3c]">
                    {current.headline}
                  </h3>
                  <p className="m-0 text-sm leading-6 text-slate-600">
                    {current.summary}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border-l-4 border-[#0d9488] bg-[#072b3c] p-5 text-white">
                <strong className="block text-sm font-extrabold text-[#9ee034]">
                  {current.calloutTitle}
                </strong>
                <p className="m-0 mt-1 text-xs leading-5 text-teal-50/85">
                  {current.calloutText}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {current.features.map((feat) => (
                <SpotlightCard
                  key={feat.number}
                  className="rounded-2xl border border-slate-200 bg-[#f8fbfc] p-5 transition hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:shadow-md"
                >
                  <span className="mb-3 inline-flex h-7 w-9 items-center justify-center rounded-md bg-teal-100/80 text-xs font-extrabold text-[#0d9488]">
                    {feat.number}
                  </span>
                  <h4 className="mb-1.5 text-base font-extrabold text-[#072b3c]">
                    {feat.title}
                  </h4>
                  <p className="m-0 text-sm leading-6 text-slate-600">
                    {feat.description}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 / INDUSTRIES (Brochure p.9) */}
      <section className="bg-gradient-to-b from-[#f4f8fc] to-white py-16 lg:py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              08 / Industries
            </span>
            <h2 className="mb-3 text-3xl font-extrabold text-[#072b3c] sm:text-4xl">
              Built around your working model.
            </h2>
            <p className="m-0 text-base text-slate-600">
              We evaluate the fit of each module against your operating model
              before proposing a solution.
            </p>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {hrmsIndustries.map((item) => (
              <SpotlightCard
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-md"
              >
                <span className="mb-3 inline-block text-xs font-extrabold text-[#0d9488]">
                  {item.number}
                </span>
                <h3 className="mb-2 text-lg font-extrabold text-[#072b3c]">
                  {item.title}
                </h3>
                <p className="m-0 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / IMPLEMENTATION (Brochure p.10) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              09 / Implementation
            </span>
            <h2 className="mb-3 text-3xl font-extrabold text-[#072b3c] sm:text-4xl">
              From discovery to go-live.
            </h2>
            <p className="m-0 text-base text-slate-600">
              A structured implementation approach helps align the software with
              your workforce policies and existing systems.
            </p>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {hrmsImplementationSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-[#f4f8fc] p-6 transition hover:-translate-y-1 hover:border-teal-300 hover:bg-white hover:shadow-md"
              >
                <strong className="mb-3 block text-3xl font-extrabold text-gradient-navy">
                  {step.number}
                </strong>
                <h3 className="mb-1.5 text-lg font-extrabold text-[#072b3c]">
                  {step.title}
                </h3>
                <p className="m-0 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 / COMMERCIAL FIT (Brochure p.11) */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              10 / Commercial Fit
            </span>
            <h2 className="mb-3 text-3xl font-extrabold text-[#072b3c] sm:text-4xl">
              A solution aligned to your needs.
            </h2>
            <p className="m-0 text-base text-slate-600">
              Choose the scope that fits your organization rather than paying
              for features you do not require.
            </p>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {hrmsCommercialModules.map((mod) => (
              <div
                key={mod.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <span className="mb-3 inline-flex h-7 w-9 items-center justify-center rounded-md bg-teal-50 text-xs font-extrabold text-[#0d9488]">
                  {mod.number}
                </span>
                <h3 className="mb-1.5 text-lg font-extrabold text-[#072b3c]">
                  {mod.title}
                </h3>
                <p className="m-0 text-sm leading-6 text-slate-600">
                  {mod.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border-l-4 border-[#9ee034] bg-[#072b3c] px-6 py-5 text-white">
            <strong className="block text-base font-extrabold text-white">
              International organizations
            </strong>
            <p className="m-0 mt-1 text-sm text-teal-50/85">
              HR and attendance can be evaluated separately from
              country-specific statutory payroll.
            </p>
          </div>
        </div>
      </section>

      {/* 07 / REQUEST A PERSONALIZED DEMO (Brochure p.12) */}
      <section
        id="request-demo"
        className="relative overflow-hidden bg-gradient-to-br from-[#04141f] via-[#072b3c] to-[#0a4654] py-20 text-white"
      >
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="section-shell relative grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow-pill eyebrow-pill-dark mb-4">
              11 / Request a Demo
            </span>
            <h2 className="mb-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Let&apos;s build a better HR experience.
            </h2>
            <p className="mb-6 text-base leading-7 text-teal-50/85">
              See how LogicHRMS can fit your organization through a personalized
              product demonstration.
            </p>

            <div className="mb-8 space-y-3">
              {[
                [
                  "Explore the platform",
                  "Review the workflows most relevant to your team.",
                ],
                [
                  "Discuss your requirements",
                  "Share employee count, locations, devices and HR policies.",
                ],
                [
                  "Receive a tailored proposal",
                  "Agree modules, implementation scope and commercial terms.",
                ],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/12 bg-white/[0.06] p-4"
                >
                  <strong className="block text-sm font-extrabold text-[#9ee034]">
                    {title}
                  </strong>
                  <span className="text-xs text-teal-50/80">{desc}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white p-5 text-[#072b3c] shadow-lg">
              <p className="m-0 text-[11px] font-bold uppercase tracking-wider text-[#0d9488]">
                {company.name}
              </p>
              <a
                href={logicHrmsInfo.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-xl font-extrabold text-[#072b3c] hover:text-[#0d9488]"
              >
                {logicHrmsInfo.websiteDisplay}
                <ArrowUpRight size={17} />
              </a>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-slate-600">
                <a
                  href={`mailto:${company.hrEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#0d9488]"
                >
                  <Mail size={13} />
                  {company.hrEmail}
                </a>
                <a
                  href={`tel:+91${company.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#0d9488]"
                >
                  <Phone size={13} />
                  +91 {company.phone}
                </a>
              </div>
              <p className="mb-0 mt-2.5 text-[11px] text-slate-500">
                {logicHrmsInfo.locationNote} {logicHrmsInfo.disclaimer}
              </p>
            </div>
          </div>

          {/* Demo Request Form */}
          <form
            onSubmit={submitDemo}
            className="rounded-3xl border border-white/15 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-xl sm:p-8 lg:col-span-7"
          >
            <h3 className="mb-1 text-2xl font-extrabold text-white">
              Request a Personalized Demo
            </h3>
            <p className="mb-6 text-sm text-teal-100/75">
              Share a few details and our team will schedule a walkthrough.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-teal-100">
                  Your name *
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  value={demoForm.name}
                  onChange={updateField}
                  placeholder="Full name"
                  className="h-12 rounded-xl border border-white/20 bg-[#04141f]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-teal-100">
                  Work email *
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  value={demoForm.email}
                  onChange={updateField}
                  placeholder="you@company.com"
                  className="h-12 rounded-xl border border-white/20 bg-[#04141f]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-teal-100">
                  Organization / Company
                </span>
                <input
                  name="company"
                  type="text"
                  value={demoForm.company}
                  onChange={updateField}
                  placeholder="Company name"
                  className="h-12 rounded-xl border border-white/20 bg-[#04141f]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-teal-100">
                  Approximate employee count
                </span>
                <select
                  name="employees"
                  value={demoForm.employees}
                  onChange={updateField}
                  className="h-12 rounded-xl border border-white/20 bg-[#04141f]/55 px-4 text-sm text-white outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                >
                  <option value="" className="text-slate-900">
                    Select range...
                  </option>
                  <option value="1-25" className="text-slate-900">
                    1–25 employees
                  </option>
                  <option value="26-100" className="text-slate-900">
                    26–100 employees
                  </option>
                  <option value="101-500" className="text-slate-900">
                    101–500 employees
                  </option>
                  <option value="500+" className="text-slate-900">
                    500+ employees
                  </option>
                </select>
              </label>
            </div>

            <label className="mt-4 flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-teal-100">
                Requirements &amp; modules of interest *
              </span>
              <textarea
                name="message"
                rows={4}
                required
                value={demoForm.message}
                onChange={updateField}
                placeholder="Share locations, biometric devices, shift patterns or payroll needs..."
                className="rounded-xl border border-white/20 bg-[#04141f]/55 p-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
              />
            </label>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-lime px-7 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Book Demo
                    <Send size={16} />
                  </>
                )}
              </button>
              <span className="text-xs text-teal-100/70">
                We reply within 24 business hours.
              </span>
            </div>

            {status && (
              <div
                role="status"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm font-medium ${
                  statusType === "success"
                    ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                    : statusType === "error"
                    ? "border-rose-400/40 bg-rose-500/15 text-rose-200"
                    : "border-cyan-400/30 bg-cyan-500/10 text-cyan-200"
                }`}
              >
                {statusType === "success" && (
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                )}
                {statusType === "error" && (
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                )}
                {statusType === "loading" && (
                  <Loader2 size={18} className="mt-0.5 shrink-0 animate-spin" />
                )}
                <span>{status}</span>
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
