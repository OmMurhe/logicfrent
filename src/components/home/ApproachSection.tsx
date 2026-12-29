import { useState } from "react";
import {
  CheckCircle2,
  Compass,
  PenTool,
  Code,
  TrendingUp,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    icon: Compass,
    summary:
      "Clarify goals, users, risks, integrations and measurable success criteria.",
    detail:
      "We align business stakeholders and technical leads early so everyone shares one realistic roadmap before engineering begins.",
    outputs: [
      "Requirements & scope brief",
      "User flow & risk checklist",
      "Priority MVP milestone plan",
    ],
    duration: "Week 1",
  },
  {
    number: "02",
    title: "Design",
    icon: PenTool,
    summary:
      "Create the architecture, UX direction, data structure and delivery plan.",
    detail:
      "We translate complex operational workflows into clean interfaces, modular API contracts and predictable sprint plans.",
    outputs: [
      "UX wireframes & prototypes",
      "System & database blueprint",
      "Sprint release schedule",
    ],
    duration: "Week 1–2",
  },
  {
    number: "03",
    title: "Build",
    icon: Code,
    summary:
      "Develop, test and review in focused iterations with weekly visibility.",
    detail:
      "Every iteration combines clean implementation, QA validation and live stakeholder demos so issues are caught early and progress stays transparent.",
    outputs: [
      "Working sprint increments",
      "Automated & manual QA logs",
      "Weekly demo reviews",
    ],
    duration: "Iterative Sprints",
  },
  {
    number: "04",
    title: "Improve",
    icon: TrendingUp,
    summary:
      "Launch smoothly, secure production, measure outcomes and continuously improve.",
    detail:
      "Go-live is the start of real impact. We help monitor stability, tighten security, surface KPIs and ship high-value enhancements.",
    outputs: [
      "Production rollout & checks",
      "Security & performance review",
      "Post-launch growth backlog",
    ],
    duration: "Ongoing",
  },
];

export default function ApproachSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = processSteps[activeIndex];
  const CurrentIcon = current.icon;

  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-gradient-to-br from-[#041020] via-[#071d38] to-[#0a2d52] py-20 text-white lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-[#9ee034]/12 blur-[100px]"
      />

      <div className="section-shell relative">
        <div
          data-reveal
          className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <span className="eyebrow-pill eyebrow-pill-dark mb-4">
              Our approach
            </span>
            <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Clear discovery, disciplined delivery, measurable improvement.
            </h2>
          </div>
          <p className="m-0 text-base leading-7 text-slate-300 lg:col-span-5">
            Logicbridge focuses on outcomes first: identify the business
            problem, design the right technical path and keep delivery
            transparent from kickoff to launch.
          </p>
        </div>

        {/* Interactive Step Selector Bar */}
        <div
          data-reveal
          className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;

            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer sm:p-5 ${
                  isActive
                    ? "border-[#9ee034]/70 bg-white/12 shadow-[0_16px_40px_rgba(0,0,0,0.28)]"
                    : "border-white/12 bg-white/[0.04] hover:border-white/30 hover:bg-white/[0.08]"
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? "bg-[#9ee034] text-[#041020]"
                        : isCompleted
                        ? "bg-[#06b6d4]/25 text-[#22d3ee]"
                        : "bg-white/10 text-slate-300"
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <span
                    className={`text-sm font-extrabold ${
                      isActive ? "text-[#9ee034]" : "text-slate-500"
                    }`}
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="mb-1 text-lg font-extrabold text-white">
                  {step.title}
                </h3>
                <p className="m-0 line-clamp-2 text-xs leading-5 text-slate-300">
                  {step.summary}
                </p>

                {/* Active progress indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#06b6d4] to-[#9ee034] transition-transform duration-300 origin-left ${
                    isActive
                      ? "scale-x-100"
                      : isCompleted
                      ? "scale-x-100 opacity-40"
                      : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Interactive Detail Showcase Panel */}
        <div
          key={current.number}
          className="animate-lb-fade-up grid grid-cols-1 gap-6 rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#9ee034]/20 text-[#9ee034]">
                <CurrentIcon size={22} />
              </span>
              <span className="rounded-full border border-[#06b6d4]/40 bg-[#06b6d4]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#67e8f9]">
                Phase {current.number} · {current.duration}
              </span>
            </div>

            <h3 className="mb-3 text-2xl font-extrabold text-white sm:text-3xl">
              {current.title}:{" "}
              <span className="font-semibold text-slate-200">
                {current.summary}
              </span>
            </h3>
            <p className="m-0 max-w-2xl text-base leading-7 text-slate-300">
              {current.detail}
            </p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-[#041020]/60 p-5 lg:col-span-5">
            <p className="mb-3.5 text-xs font-bold uppercase tracking-wider text-[#9ee034]">
              Key Deliverables
            </p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {current.outputs.map((output) => (
                <li
                  key={output}
                  className="flex items-center gap-2.5 text-sm font-medium text-slate-200"
                >
                  <CheckCircle2 size={17} className="shrink-0 text-[#9ee034]" />
                  {output}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
