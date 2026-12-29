import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Globe,
  Handshake,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { readApiResponse } from "../shared";
import { company } from "../constants/company";
import SpotlightCard from "../components/common/SpotlightCard";

const serviceOptions = [
  "LogicHRMS Demo",
  "Web Development",
  "Mobile App",
  "UI/UX Design",
  "Full Project",
  "Application Development",
  "Testing & QA",
  "Project Management",
  "BigData Analytics",
  "Digital Marketing",
  "IT Staffing",
  "Cyber Security",
];

const helpCards = [
  {
    icon: Sparkles,
    title: "New project enquiry",
    text: "Send your idea, expected features, budget range and preferred timeline. We will help you shape the right scope.",
  },
  {
    icon: Wrench,
    title: "Existing system support",
    text: "Need improvements, testing, reporting or maintenance? Share your current website/app details and priority issues.",
  },
  {
    icon: Handshake,
    title: "Hiring and partnership",
    text: "For career and staffing requests, contact HR with your role, experience, location and notice period.",
  },
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: initialService,
    message: "",
  });
  const [copied, setCopied] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const svc = searchParams.get("service");
    if (svc) {
      setForm((prev) => ({ ...prev, service: svc }));
    }
  }, [searchParams]);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Safe fallback
    }
  };

  const update = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatusType("loading");
    setStatus("Sending your enquiry...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await readApiResponse(response);
      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Unable to send enquiry.");
      }
      setStatusType("success");
      setStatus(result.message);
      setForm({ name: "", email: "", company: "", service: "", message: "" });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to send enquiry.";
      setStatusType("error");
      setStatus(`${message} You can also email ${company.hrEmail}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#041020] via-[#071d38] to-[#0b355c] py-20 text-white">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#06b6d4]/20 blur-[110px]"
        />

        <div className="section-shell relative">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-slate-300"
          >
            <Link to="/" className="hover:text-[#9ee034]">
              Home
            </Link>
            <ChevronRight size={14} className="text-slate-500" />
            <span className="text-[#9ee034]">Contact</span>
          </nav>

          <span className="eyebrow-pill eyebrow-pill-dark mb-4">
            Contact Us
          </span>

          <h1 className="mb-4 max-w-4xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl">
            Let&apos;s plan your{" "}
            <span className="text-gradient-brand">next digital project</span>.
          </h1>
          <p className="m-0 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Reach out for application development, testing, analytics, cyber
            security, staffing and digital marketing support.
          </p>
        </div>
      </section>

      {/* Location + Interactive Map */}
      <section className="bg-[#f4f8fc] py-16">
        <div className="section-shell grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-5">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              Our location
            </span>
            <h2 className="mb-5 text-2xl font-extrabold text-[#071d38]">
              {company.name}
            </h2>

            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3 rounded-2xl bg-[#f4f8fc] p-4">
                <MapPin size={18} className="mt-0.5 shrink-0 text-blue-600" />
                <div>
                  <strong className="block text-xs uppercase tracking-wider text-slate-500">
                    Address
                  </strong>
                  <span className="text-sm leading-6 text-slate-800">
                    {company.address}
                  </span>
                </div>
              </div>

              {[
                {
                  key: "hr",
                  icon: Mail,
                  label: "HR Email",
                  value: company.hrEmail,
                  href: `mailto:${company.hrEmail}`,
                },
                {
                  key: "phone",
                  icon: Phone,
                  label: "Phone",
                  value: `+91 ${company.phone}`,
                  href: `tel:+91${company.phone}`,
                },
              ].map(({ key, icon: Icon, label, value, href }) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-2 rounded-2xl bg-[#f4f8fc] p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon size={17} className="shrink-0 text-blue-600" />
                    <div className="min-w-0">
                      <strong className="block text-[11px] uppercase tracking-wider text-slate-500">
                        {label}
                      </strong>
                      <a
                        href={href}
                        className="block truncate text-sm font-bold text-[#071d38] hover:text-blue-700"
                      >
                        {value}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(key, value)}
                    aria-label={`Copy ${label}`}
                    className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-white hover:text-blue-700 cursor-pointer"
                  >
                    {copied === key ? (
                      <Check size={15} className="text-emerald-600" />
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                </div>
              ))}

              <div className="flex items-center gap-3 rounded-2xl bg-[#f4f8fc] p-4">
                <Globe size={17} className="shrink-0 text-emerald-600" />
                <div>
                  <strong className="block text-[11px] uppercase tracking-wider text-slate-500">
                    Website
                  </strong>
                  <a
                    href="http://www.logicbridgesoftware.com/"
                    className="text-sm font-bold text-blue-700 hover:underline"
                  >
                    {company.website}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-7">
            <iframe
              title="Logicbridge location map"
              src="https://www.google.com/maps?q=Plot%20No%2013%2C%20Bhagya%20Nagar%2C%20Aurangabad%2C%20Maharashtra%20431001&output=embed"
              loading="lazy"
              className="block h-full min-h-[420px] w-full border-0"
            />
          </div>
        </div>
      </section>

      {/* Help Cards */}
      <section className="bg-white py-16">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              How we can help
            </span>
            <h2 className="m-0 text-3xl font-extrabold text-[#071d38]">
              Share the stage of your project and we will guide the next step.
            </h2>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {helpCards.map(({ icon: Icon, title, text }) => (
              <SpotlightCard
                key={title}
                className="rounded-2xl border border-slate-200 bg-[#f4f8fc] p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#071d38] to-[#1656d9] text-[#9ee034]">
                  <Icon size={20} />
                </span>
                <h3 className="mb-2 text-lg font-extrabold text-[#071d38]">
                  {title}
                </h3>
                <p className="m-0 text-sm leading-6 text-slate-600">{text}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Enquiry Form */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#041020] via-[#071d38] to-[#0a365f] py-20 text-white">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="section-shell relative max-w-4xl">
          <div className="mb-10 text-center">
            <span className="eyebrow-pill eyebrow-pill-dark mb-4">
              Get in touch
            </span>
            <h2 className="mb-3 text-3xl font-extrabold text-white sm:text-4xl">
              Tell us what you want to build.
            </h2>
            <p className="mx-auto m-0 max-w-xl text-base text-slate-300">
              Send a quick project note and our team will respond within 24
              hours.
            </p>
          </div>

          <form
            className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 shadow-2xl backdrop-blur-xl sm:p-8"
            onSubmit={submitContact}
          >
            <div className="mb-6">
              <span className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-[#9ee034]">
                Select Service
              </span>
              <div className="flex flex-wrap gap-2">
                {serviceOptions.slice(0, 8).map((option) => {
                  const active = form.service === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, service: option }))
                      }
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                        active
                          ? "border-[#9ee034] bg-[#9ee034] text-[#041020]"
                          : "border-white/20 bg-white/5 text-slate-200 hover:border-white/40"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Your name *
                </span>
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={update}
                  required
                  className="h-12 rounded-xl border border-white/18 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Email address *
                </span>
                <input
                  name="email"
                  type="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={update}
                  required
                  className="h-12 rounded-xl border border-white/18 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Company name
                </span>
                <input
                  name="company"
                  type="text"
                  placeholder="Company name"
                  value={form.company}
                  onChange={update}
                  className="h-12 rounded-xl border border-white/18 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Service needed *
                </span>
                <select
                  name="service"
                  value={form.service}
                  onChange={update}
                  required
                  className="h-12 rounded-xl border border-white/18 bg-[#041020]/55 px-4 text-sm text-white outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                >
                  <option value="" className="text-slate-900">
                    Service needed...
                  </option>
                  {serviceOptions.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="text-slate-900"
                    >
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="mt-4 flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-slate-300">
                Project details *
              </span>
              <textarea
                name="message"
                rows={5}
                placeholder="Tell us about your project..."
                value={form.message}
                onChange={update}
                required
                className="rounded-xl border border-white/18 bg-[#041020]/55 p-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
              />
            </label>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                className="btn-lime px-7 disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>
              <span className="text-xs text-slate-400">
                Response within 24 business hours.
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
