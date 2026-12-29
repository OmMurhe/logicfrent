import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { readApiResponse } from "../../shared";
import { company } from "../../constants/company";

const serviceOptions = [
  "LogicHRMS Demo",
  "Web Development",
  "Mobile App",
  "UI/UX Design",
  "Full Project",
  "Testing & QA",
  "BigData Analytics",
  "Cyber Security",
  "Digital Marketing",
];

const initialForm = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      setForm(initialForm);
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
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-[#041020] via-[#071e3a] to-[#0a365f] py-20 text-white lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#06b6d4]/18 blur-[120px]"
      />

      <div className="section-shell relative">
        <div
          data-reveal
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
        >
          {/* Left info column */}
          <div className="lg:col-span-5">
            <span className="eyebrow-pill eyebrow-pill-dark mb-4">
              Get in touch
            </span>

            <h2 className="mb-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Ready to build something great?
            </h2>

            <p className="mb-8 text-base leading-7 text-slate-300">
              Tell us about your project and we will get back to you within 24
              hours with clear next steps.
            </p>

            <div className="flex flex-col gap-3.5">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9ee034]/15 text-[#9ee034]">
                  <Clock size={18} />
                </span>
                <div>
                  <strong className="block text-sm font-bold text-white">
                    Fast 24-Hour Response
                  </strong>
                  <span className="text-xs text-slate-300">
                    Direct reply from our delivery team — no call centers.
                  </span>
                </div>
              </div>

              <a
                href={`tel:+91${company.phone}`}
                className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-sm transition hover:border-[#9ee034]/50 hover:bg-white/[0.09]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9ee034]/15 text-[#9ee034]">
                  <Phone size={18} />
                </span>
                <div>
                  <strong className="block text-sm font-bold text-white">
                    Call Directly
                  </strong>
                  <span className="text-xs text-slate-300">
                    +91 {company.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-200">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong className="block text-sm font-bold text-white">
                    Office Location
                  </strong>
                  <span className="text-xs leading-5 text-slate-300">
                    {company.address}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right interactive form card */}
          <form
            className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-8 lg:col-span-7"
            onSubmit={submitContact}
          >
            {/* Interactive service selector pills */}
            <div className="mb-6">
              <span className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-[#9ee034]">
                Quick Select Service
              </span>
              <div className="flex flex-wrap gap-2">
                {serviceOptions.map((option) => {
                  const selected = form.service === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, service: option }))
                      }
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                        selected
                          ? "border-[#9ee034] bg-[#9ee034] text-[#041020] shadow-md"
                          : "border-white/20 bg-white/5 text-slate-200 hover:border-white/40 hover:bg-white/10"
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
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={update}
                  required
                  className="h-12 rounded-xl border border-white/18 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Email address *
                </span>
                <input
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={update}
                  required
                  className="h-12 rounded-xl border border-white/18 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Company name
                </span>
                <input
                  name="company"
                  type="text"
                  placeholder="Optional"
                  value={form.company}
                  onChange={update}
                  className="h-12 rounded-xl border border-white/18 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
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
                  className="h-12 rounded-xl border border-white/18 bg-[#041020]/55 px-4 text-sm text-white outline-none transition focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                >
                  <option value="" className="text-slate-900">
                    Choose a service...
                  </option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option} className="text-slate-900">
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
                rows={4}
                placeholder="Tell us about your goals, timeline and features..."
                value={form.message}
                onChange={update}
                required
                className="rounded-xl border border-white/18 bg-[#041020]/55 p-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
              />
            </label>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
                    Send Enquiry
                    <Send size={16} />
                  </>
                )}
              </button>

              <span className="text-xs text-slate-400">
                Your details stay strictly confidential.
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
      </div>
    </section>
  );
}
