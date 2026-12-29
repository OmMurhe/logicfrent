import { useState } from "react";
import {
  ArrowRight,
  Check,
  Code2,
  Database,
  Kanban,
  Megaphone,
  ShieldCheck,
  Smartphone,
  TestTube2,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { asset } from "../../shared";

const services = [
  {
    id: "application",
    slug: "application-development",
    icon: Code2,
    title: "Application Development",
    summary:
      "Custom web portals, business applications, dashboards and API systems built for performance and long-term maintainability.",
    highlights: [
      "Web apps & client portals",
      "REST APIs & integrations",
      "Responsive admin dashboards",
    ],
    image: asset("photos/web-development.jpg"),
  },
  {
    id: "qa",
    slug: "testing-qa",
    icon: TestTube2,
    title: "Testing & QA",
    summary:
      "Manual testing, automation planning, regression cycles and release checks that help reduce production risk.",
    highlights: [
      "Functional & UI validation",
      "Regression test cycles",
      "Cross-browser release checks",
    ],
    image: asset("photos/digital-workspace.jpg"),
  },
  {
    id: "project",
    slug: "project-management",
    icon: Kanban,
    title: "Project Management",
    summary:
      "Sprint planning, coordination, reporting and governance to keep clients, developers and stakeholders aligned.",
    highlights: [
      "Milestone & sprint tracking",
      "Risk & blocker management",
      "Transparent status reports",
    ],
    image: asset("photos/strategy-meeting.jpg"),
  },
  {
    id: "analytics",
    slug: "bigdata-analytics",
    icon: Database,
    title: "BigData Analytics",
    summary:
      "Data pipelines, dashboards and reporting systems that turn operational data into clear decisions.",
    highlights: [
      "Executive KPI dashboards",
      "Data cleanup & modeling",
      "Automated reporting flows",
    ],
    image: asset("photos/data-analytics.jpg"),
  },
  {
    id: "marketing",
    slug: "digital-marketing",
    icon: Megaphone,
    title: "Digital Marketing",
    summary:
      "SEO, campaigns, content support and lead-generation workflows connected to measurable business outcomes.",
    highlights: [
      "SEO-ready page strategy",
      "Campaign landing funnels",
      "Performance measurement",
    ],
    image: asset("photos/ui-ux-design.jpg"),
  },
  {
    id: "staffing",
    slug: "it-staffing",
    icon: Users,
    title: "IT Staffing",
    summary:
      "Technology resource support for development, QA, analytics, project coordination and digital operations.",
    highlights: [
      "Vetted dev, QA & data talent",
      "Flexible engagement models",
      "Fast team onboarding",
    ],
    image: asset("photos/team-engineering.jpg"),
  },
  {
    id: "security",
    slug: "cyber-security",
    icon: ShieldCheck,
    title: "Cyber Security",
    summary:
      "Practical security reviews, access controls, vulnerability checks and safer application delivery practices.",
    highlights: [
      "Access & permission audits",
      "Configuration reviews",
      "Safer release practices",
    ],
    image: asset("photos/cyber-security.jpg"),
  },
  {
    id: "mobile",
    slug: "mobile-app",
    icon: Smartphone,
    title: "Mobile App",
    summary:
      "Android and iOS app experiences for customer portals, internal tools and digital product ideas.",
    highlights: [
      "Android & iOS app flows",
      "API-connected features",
      "Store release support",
    ],
    image: asset("photos/mobile-app.jpg"),
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState(services[0]);
  const ActiveIcon = active.icon;

  return (
    <section id="services" className="bg-white py-20 lg:py-24">
      <div className="section-shell">
        <div
          data-reveal
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-4">
              How we help
            </span>
            <h2 className="mb-4 text-3xl font-extrabold leading-tight text-[#071d38] sm:text-4xl lg:text-5xl">
              Services for modern digital businesses
            </h2>
            <p className="m-0 text-base leading-7 text-slate-600 sm:text-lg">
              Choose one focused capability or bring us in as a delivery partner
              across the entire software lifecycle.
            </p>
          </div>

          <Link
            to="/services"
            className="btn-navy group w-fit shrink-0"
          >
            View All 8 Services
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div
          data-reveal
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
        >
          {/* Interactive Service Selector List */}
          <div
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
            role="tablist"
            aria-label="Core services"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              const isSelected = active.id === service.id;

              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(service)}
                  onMouseEnter={() => setActive(service)}
                  className={`group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-[#071d38] bg-gradient-to-r from-[#071d38] to-[#0f3460] text-white shadow-[0_14px_30px_rgba(7,29,56,0.2)] lg:translate-x-1.5"
                      : "border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? "bg-[#9ee034] text-[#041020]"
                          : "bg-blue-50 text-blue-700 group-hover:bg-blue-100"
                      }`}
                    >
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-[11px] font-bold tracking-wider ${
                          isSelected ? "text-[#9ee034]" : "text-slate-400"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="block truncate text-[15px] font-bold">
                        {service.title}
                      </span>
                    </span>
                  </span>

                  <ArrowRight
                    size={16}
                    className={`shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? "translate-x-0.5 text-[#9ee034]"
                        : "text-slate-400 group-hover:translate-x-1 group-hover:text-blue-600"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Animated Feature Preview Panel */}
          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_22px_60px_rgba(7,21,38,0.09)] lg:col-span-7 flex flex-col">
            <div className="relative h-64 overflow-hidden sm:h-80">
              <img
                key={active.id}
                src={active.image}
                alt={active.title}
                className="h-full w-full object-cover animate-lb-scale-in"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041020]/75 via-transparent to-transparent" />

              <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#041020]/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#9ee034] backdrop-blur-md">
                <ActiveIcon size={14} />
                Featured Service
              </span>
            </div>

            <div
              key={`body-${active.id}`}
              className="flex flex-1 flex-col justify-between p-6 sm:p-8 animate-lb-fade-up"
            >
              <div>
                <h3 className="mb-3 text-2xl font-extrabold text-[#071d38] sm:text-3xl">
                  {active.title}
                </h3>

                <p className="mb-6 text-base leading-7 text-slate-600">
                  {active.summary}
                </p>

                <ul className="mb-7 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {active.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-xl bg-[#f4f8fc] px-3 py-2.5 text-xs font-semibold text-slate-700"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={`/services/${active.slug}`}
                  className="btn-navy group"
                >
                  Explore {active.title}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  to={`/contact?service=${encodeURIComponent(active.title)}`}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 px-5 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
