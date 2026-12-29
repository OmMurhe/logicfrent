import { useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Rocket,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";

const industries = [
  {
    name: "Startups",
    icon: Rocket,
    headline: "Launch faster from concept to first paying users.",
    description:
      "MVP web apps, mobile prototypes, landing pages and analytics setup engineered so founders can validate quickly and scale without costly rewrites.",
    services: [
      { label: "Application Development", slug: "application-development" },
      { label: "Mobile App", slug: "mobile-app" },
      { label: "Digital Marketing", slug: "digital-marketing" },
    ],
  },
  {
    name: "Education",
    icon: GraduationCap,
    headline: "Modern portals for students, faculty and administration.",
    description:
      "Learning workflows, enquiry portals, attendance dashboards and mobile-friendly experiences that simplify daily campus and institute operations.",
    services: [
      { label: "Application Development", slug: "application-development" },
      { label: "BigData Analytics", slug: "bigdata-analytics" },
      { label: "Testing & QA", slug: "testing-qa" },
    ],
  },
  {
    name: "Healthcare",
    icon: HeartPulse,
    headline: "Dependable systems built with security and privacy in mind.",
    description:
      "Appointment portals, internal staff dashboards, quality validation and access-control reviews designed for dependable healthcare workflows.",
    services: [
      { label: "Cyber Security", slug: "cyber-security" },
      { label: "Application Development", slug: "application-development" },
      { label: "Testing & QA", slug: "testing-qa" },
    ],
  },
  {
    name: "Retail",
    icon: ShoppingBag,
    headline: "Connected storefronts, inventory tracking and growth funnels.",
    description:
      "Customer-facing apps, campaign landing pages, sales reporting dashboards and QA support that keep peak traffic experiences smooth.",
    services: [
      { label: "Digital Marketing", slug: "digital-marketing" },
      { label: "Mobile App", slug: "mobile-app" },
      { label: "BigData Analytics", slug: "bigdata-analytics" },
    ],
  },
  {
    name: "Finance",
    icon: Landmark,
    headline: "Accurate reporting, strong controls and audited releases.",
    description:
      "Structured dashboards, secure workflow reviews, regression QA and disciplined project management tailored for high-trust operations.",
    services: [
      { label: "Cyber Security", slug: "cyber-security" },
      { label: "BigData Analytics", slug: "bigdata-analytics" },
      { label: "Project Management", slug: "project-management" },
    ],
  },
  {
    name: "Logistics",
    icon: Truck,
    headline: "Real-time visibility across operations and field teams.",
    description:
      "Tracking portals, field-staff mobile apps, automated reporting and integration pipelines that keep shipments and teams coordinated.",
    services: [
      { label: "Mobile App", slug: "mobile-app" },
      { label: "BigData Analytics", slug: "bigdata-analytics" },
      { label: "Application Development", slug: "application-development" },
    ],
  },
  {
    name: "Professional Services",
    icon: Briefcase,
    headline: "Streamline client onboarding, leads and delivery.",
    description:
      "Service websites, CRM enquiry flows, client portals and SEO campaigns that turn website visitors into qualified business conversations.",
    services: [
      { label: "Digital Marketing", slug: "digital-marketing" },
      { label: "Project Management", slug: "project-management" },
      { label: "Application Development", slug: "application-development" },
    ],
  },
  {
    name: "Enterprise Teams",
    icon: Building2,
    headline: "Extend internal capacity without sacrificing quality.",
    description:
      "Dedicated IT staffing, QA automation planning, structured governance and modernization support for growing engineering organizations.",
    services: [
      { label: "IT Staffing", slug: "it-staffing" },
      { label: "Testing & QA", slug: "testing-qa" },
      { label: "Project Management", slug: "project-management" },
    ],
  },
];

export default function IndustriesSection() {
  const [active, setActive] = useState(industries[0]);
  const ActiveIcon = active.icon;

  return (
    <section
      id="industries"
      className="bg-gradient-to-b from-[#f4f8fc] to-white py-20 lg:py-24"
    >
      <div className="section-shell">
        <div data-reveal className="mb-10 max-w-2xl">
          <span className="eyebrow-pill eyebrow-pill-light mb-4">
            Industries
          </span>
          <h2 className="mb-3 text-3xl font-extrabold leading-tight text-[#071d38] sm:text-4xl lg:text-5xl">
            Flexible delivery for teams that need dependable systems.
          </h2>
          <p className="m-0 text-base text-slate-600">
            Select an industry below to explore how we tailor solutions for its
            workflows.
          </p>
        </div>

        {/* Interactive pill selector */}
        <div
          data-reveal
          className="mb-8 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Industries we serve"
        >
          {industries.map((item) => {
            const Icon = item.icon;
            const isSelected = active.name === item.name;
            return (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(item)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "border-[#071d38] bg-[#071d38] text-white shadow-[0_10px_24px_rgba(7,29,56,0.2)]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                }`}
              >
                <Icon
                  size={15}
                  className={isSelected ? "text-[#9ee034]" : "text-blue-600"}
                />
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Selected Industry Spotlight Card */}
        <div
          key={active.name}
          className="animate-lb-fade-up grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(7,21,38,0.07)] sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071d38] to-[#1656d9] text-[#9ee034] shadow-md">
                <ActiveIcon size={22} />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {active.name} Solutions
              </span>
            </div>

            <h3 className="mb-3 text-2xl font-extrabold text-[#071d38] sm:text-3xl">
              {active.headline}
            </h3>
            <p className="m-0 max-w-2xl text-base leading-7 text-slate-600">
              {active.description}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-[#f4f8fc] p-5 lg:col-span-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Recommended Services
            </p>
            <div className="flex flex-col gap-2">
              {active.services.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-[#071d38] transition hover:border-blue-300 hover:text-blue-700"
                >
                  {svc.label}
                  <ArrowRight
                    size={15}
                    className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
