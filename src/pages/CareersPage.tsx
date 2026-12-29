import { useRef, useState } from "react";
import type { DragEvent, FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  FileText,
  Lightbulb,
  Loader2,
  MessageSquare,
  Rocket,
  UploadCloud,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { readApiResponse } from "../shared";
import { company } from "../constants/company";
import SpotlightCard from "../components/common/SpotlightCard";

const jobs = [
  {
    title: "Application Developer",
    type: "Full-Time / Hybrid",
    text: "Web, mobile, API and enterprise application development.",
  },
  {
    title: "QA Engineer",
    type: "Full-Time / Hybrid",
    text: "Manual testing, automation, test cases and release quality.",
  },
  {
    title: "Big Data Analyst",
    type: "Full-Time / Hybrid",
    text: "Data processing, reporting, dashboards and analytics support.",
  },
  {
    title: "Cyber Security Associate",
    type: "Full-Time / Hybrid",
    text: "Security monitoring, vulnerability checks and compliance support.",
  },
  {
    title: "Digital Marketing Executive",
    type: "Full-Time / Hybrid",
    text: "SEO, campaigns, content, social media and lead generation.",
  },
  {
    title: "Project Coordinator",
    type: "Full-Time / Hybrid",
    text: "Planning, task tracking, client communication and delivery reporting.",
  },
];

const culture = [
  {
    icon: Lightbulb,
    title: "Learning mindset",
    text: "We value people who ask good questions, learn quickly and improve with every project.",
  },
  {
    icon: MessageSquare,
    title: "Client communication",
    text: "Clear updates, ownership and honest coordination are part of how our team works.",
  },
  {
    icon: Rocket,
    title: "Real project exposure",
    text: "Team members contribute to web apps, mobile apps, QA, analytics, security and marketing work.",
  },
];

const hiringSteps = [
  [
    "01",
    "Apply",
    "Send your resume with role, location, experience and notice period.",
  ],
  ["02", "Screening", "HR reviews your profile and checks basic role fit."],
  [
    "03",
    "Discussion",
    "Short technical or functional discussion based on the role.",
  ],
  [
    "04",
    "Selection",
    "Final discussion, offer details and joining coordination.",
  ],
];

const emptyForm = {
  role: "",
  candidate: "",
  email: "",
  phone: "",
  experienceYears: "",
  currentLocation: "",
  noticePeriod: "",
  portfolioUrl: "",
};

export default function CareersPage() {
  const [form, setForm] = useState(emptyForm);
  const [resume, setResume] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectRole = (roleTitle: string) => {
    setForm((prev) => ({ ...prev, role: roleTitle }));
    document
      .getElementById("apply-form")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleFile = (file: File | null) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setStatusType("error");
      setStatus("Resume size cannot exceed 10 MB.");
      return;
    }
    setResume(file);
    setStatus("");
    setStatusType("idle");
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    const droppedFile = event.dataTransfer.files?.[0] || null;
    handleFile(droppedFile);
  };

  const submitResume = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!resume) {
      setStatusType("error");
      setStatus("Please attach your resume (PDF, DOC, or DOCX).");
      return;
    }

    if (resume.size > 10 * 1024 * 1024) {
      setStatusType("error");
      setStatus("Resume size cannot exceed 10 MB.");
      return;
    }

    setIsSubmitting(true);
    setStatusType("loading");
    setStatus("Sending resume to HR...");

    try {
      const payload = new FormData();
      payload.append("role", form.role.trim());
      payload.append("candidate", form.candidate.trim());
      payload.append("email", form.email.trim());
      payload.append("phone", form.phone.trim());
      payload.append("experienceYears", form.experienceYears.trim());
      payload.append("currentLocation", form.currentLocation.trim());
      payload.append("noticePeriod", form.noticePeriod.trim());
      payload.append("portfolioUrl", form.portfolioUrl.trim());
      payload.append("resume", resume);

      const response = await fetch("/api/careers", {
        method: "POST",
        body: payload,
      });

      const result = await readApiResponse(response);
      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Unable to send resume.");
      }

      setStatusType("success");
      setStatus(result.message);
      setForm(emptyForm);
      setResume(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to send resume.";
      setStatusType("error");
      setStatus(`${message} You can also email ${company.hrEmail}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#041020] via-[#071d38] to-[#0b355c] py-20 text-white lg:py-24">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#9ee034]/15 blur-[110px]"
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
            <span className="text-[#9ee034]">Careers</span>
          </nav>

          <span className="eyebrow-pill eyebrow-pill-dark mb-5">
            <Briefcase size={13} />
            Careers at Logicbridge
          </span>

          <h1 className="mb-5 max-w-4xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Join a team building software with{" "}
            <span className="text-gradient-brand">real business impact</span>.
          </h1>

          <p className="mb-8 max-w-2xl text-lg leading-7 text-slate-300">
            We are looking for curious people who enjoy solving practical
            problems, communicating clearly and growing fast.
          </p>

          <button
            type="button"
            onClick={() =>
              document
                .getElementById("apply-form")
                ?.scrollIntoView({ behavior: "smooth", block: "center" })
            }
            className="btn-lime"
          >
            Apply Now
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Open Roles */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              Open focus areas
            </span>
            <h2 className="mb-2 text-3xl font-extrabold text-[#071d38] sm:text-4xl">
              Send your profile for current and upcoming roles.
            </h2>
            <p className="m-0 text-sm text-slate-600 sm:text-base">
              Click any role below to pre-fill the application form.
            </p>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {jobs.map(({ title, type, text }) => {
              const selected = form.role === title;
              return (
                <SpotlightCard
                  key={title}
                  className={`group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                    selected
                      ? "border-blue-500 bg-blue-50/40 shadow-md"
                      : "border-slate-200 bg-white shadow-sm hover:border-blue-300 hover:shadow-lg"
                  }`}
                >
                  <div>
                    <span className="mb-3 inline-block rounded-full bg-emerald-500/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      {type}
                    </span>
                    <h3 className="mb-2 text-xl font-extrabold text-[#071d38]">
                      {title}
                    </h3>
                    <p className="mb-6 text-sm leading-6 text-slate-600">
                      {text}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectRole(title)}
                    className="inline-flex w-fit items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-[#071d38] cursor-pointer"
                  >
                    Quick Apply
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="bg-white py-16 lg:py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              Life at Logicbridge
            </span>
            <h2 className="m-0 text-3xl font-extrabold text-[#071d38] sm:text-4xl">
              Grow with a team focused on practical technology delivery.
            </h2>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {culture.map(({ icon: Icon, title, text }) => (
              <div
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Steps */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              Hiring process
            </span>
            <h2 className="m-0 text-3xl font-extrabold text-[#071d38] sm:text-4xl">
              Simple, clear and respectful hiring steps.
            </h2>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {hiringSteps.map(([number, title, text]) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <strong className="mb-3 block text-3xl font-extrabold text-gradient-navy">
                  {number}
                </strong>
                <h3 className="mb-2 text-lg font-extrabold text-[#071d38]">
                  {title}
                </h3>
                <p className="m-0 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Resume Application Panel */}
      <section
        id="apply-form"
        className="relative overflow-hidden bg-gradient-to-br from-[#041020] via-[#071d38] to-[#0a4b63] py-20 text-white"
      >
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="section-shell relative grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow-pill eyebrow-pill-dark mb-4">
              Apply now
            </span>
            <h2 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl">
              Share your resume with HR.
            </h2>
            <p className="mb-6 text-base leading-7 text-slate-300">
              Tell us which role excites you and attach your latest resume. Our
              HR team reviews every application carefully.
            </p>
            <p className="m-0 text-sm text-slate-300">
              Or email directly at{" "}
              <a
                href={`mailto:${company.hrEmail}`}
                className="font-bold text-[#9ee034] hover:underline"
              >
                {company.hrEmail}
              </a>
            </p>
          </div>

          <form
            className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 shadow-2xl backdrop-blur-xl sm:p-8 lg:col-span-7"
            onSubmit={submitResume}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Role interested in *
                </span>
                <input
                  name="role"
                  type="text"
                  placeholder="e.g. Application Developer"
                  value={form.role}
                  onChange={(event) =>
                    setForm({ ...form, role: event.target.value })
                  }
                  required
                  className="h-12 rounded-xl border border-white/20 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Your full name *
                </span>
                <input
                  name="candidate"
                  type="text"
                  placeholder="Enter your name"
                  value={form.candidate}
                  onChange={(event) =>
                    setForm({ ...form, candidate: event.target.value })
                  }
                  required
                  className="h-12 rounded-xl border border-white/20 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Email address *
                </span>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  maxLength={254}
                  autoComplete="email"
                  required
                  className="h-12 rounded-xl border border-white/20 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Phone number *
                </span>
                <input
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(event) =>
                    setForm({ ...form, phone: event.target.value })
                  }
                  maxLength={30}
                  autoComplete="tel"
                  required
                  className="h-12 rounded-xl border border-white/20 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Experience (years)
                </span>
                <input
                  name="experienceYears"
                  type="number"
                  min="0"
                  max="50"
                  step="0.5"
                  placeholder="e.g. 3"
                  value={form.experienceYears}
                  onChange={(event) =>
                    setForm({ ...form, experienceYears: event.target.value })
                  }
                  className="h-12 rounded-xl border border-white/20 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Current location
                </span>
                <input
                  name="currentLocation"
                  type="text"
                  placeholder="City, Country"
                  value={form.currentLocation}
                  onChange={(event) =>
                    setForm({ ...form, currentLocation: event.target.value })
                  }
                  maxLength={150}
                  className="h-12 rounded-xl border border-white/20 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Notice period
                </span>
                <input
                  name="noticePeriod"
                  type="text"
                  placeholder="e.g. Immediate / 30 days"
                  value={form.noticePeriod}
                  onChange={(event) =>
                    setForm({ ...form, noticePeriod: event.target.value })
                  }
                  maxLength={80}
                  className="h-12 rounded-xl border border-white/20 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-xs font-semibold text-slate-300">
                  Portfolio / LinkedIn URL
                </span>
                <input
                  name="portfolioUrl"
                  type="url"
                  placeholder="https://linkedin.com/in/your-profile"
                  value={form.portfolioUrl}
                  onChange={(event) =>
                    setForm({ ...form, portfolioUrl: event.target.value })
                  }
                  maxLength={500}
                  className="h-12 rounded-xl border border-white/20 bg-[#041020]/55 px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-[#9ee034] focus:ring-2 focus:ring-[#9ee034]/25"
                />
              </label>
            </div>

            {/* Drag & drop resume uploader */}
            <div className="mt-5">
              <span className="mb-1.5 block text-xs font-semibold text-slate-300">
                Upload resume (PDF, DOC, DOCX · Max 10 MB) *
              </span>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-7 text-center transition ${
                  dragActive
                    ? "border-[#9ee034] bg-[#9ee034]/10"
                    : "border-white/25 bg-[#041020]/40 hover:border-[#06b6d4] hover:bg-[#041020]/60"
                }`}
              >
                <input
                  ref={fileInputRef}
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(event) =>
                    handleFile(event.target.files?.[0] || null)
                  }
                  className="hidden"
                />

                {resume ? (
                  <div className="flex w-full items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3 text-left">
                    <div className="flex min-w-0 items-center gap-3">
                      <FileText size={22} className="shrink-0 text-[#9ee034]" />
                      <div className="min-w-0">
                        <p className="m-0 truncate text-sm font-bold text-white">
                          {resume.name}
                        </p>
                        <p className="m-0 text-xs text-slate-300">
                          {(resume.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setResume(null);
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      aria-label="Remove resume"
                      className="rounded-lg p-1.5 text-slate-300 hover:bg-white/15 hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <>
                    <UploadCloud size={30} className="mb-2 text-[#22d3ee]" />
                    <p className="m-0 text-sm font-semibold text-white">
                      Drag &amp; drop your resume here, or click to browse
                    </p>
                    <p className="m-0 mt-1 text-xs text-slate-400">
                      Accepted formats: PDF, DOC, DOCX (up to 10 MB)
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                className="btn-lime px-7 disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Send Resume
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              <small className="text-xs text-slate-400">
                Sent directly to {company.hrEmail}
              </small>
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
