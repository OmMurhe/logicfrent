import { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle,
  ChevronRight,
  Search,
  Smile,
  Users,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { asset } from "../shared";
import { company } from "../constants/company";
import { services, getServiceUrl } from "../constants/serviceCatalog";
import SpotlightCard from "../components/common/SpotlightCard";

const categories = [
  "All",
  "Engineering",
  "Data & QA",
  "Growth & Security",
  "Advisory & Talent",
] as const;

type Category = (typeof categories)[number];

const serviceCategoryMap: Record<string, Exclude<Category, "All">> = {
  "Application Development": "Engineering",
  "Mobile App": "Engineering",
  "Testing & QA": "Data & QA",
  "BigData Analytics": "Data & QA",
  "Digital Marketing": "Growth & Security",
  "Cyber Security": "Growth & Security",
  "Project Management": "Advisory & Talent",
  "IT Staffing": "Advisory & Talent",
};

const packages = [
  {
    name: "Startup Launch",
    tag: "MVP & Web Presence",
    text: "Landing page, website, enquiry forms, basic SEO setup and launch support for new companies.",
  },
  {
    name: "Business Automation",
    tag: "Workflows & Portals",
    text: "Internal portals, dashboards, workflows and reports that reduce manual follow-up.",
  },
  {
    name: "Managed IT Delivery",
    tag: "Ongoing Partner",
    text: "Ongoing development, testing, security, analytics and digital marketing support for growing teams.",
  },
];

const processSteps = [
  ["Understand", "We map goals, users, priorities, risks and expectations."],
  [
    "Plan",
    "We define scope, design direction, delivery milestones and success measures.",
  ],
  [
    "Build",
    "We execute through development, QA reviews, updates and feedback.",
  ],
  ["Support", "We launch, monitor, secure and improve the product."],
];

const industries = [
  "Healthcare",
  "Education",
  "Retail",
  "Finance",
  "Logistics",
  "Startups",
  "Professional Services",
  "Local Businesses",
];

const metrics = [
  { value: "10", label: "Satisfied People", icon: Smile },
  { value: "20", label: "Expert Members", icon: Users },
  { value: "10", label: "Successful Projects", icon: CheckCircle },
  { value: "2", label: "Award Recognitions", icon: Award },
];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter(([, title, summary, detail]) => {
      const matchesCat =
        selectedCategory === "All" ||
        serviceCategoryMap[title] === selectedCategory;
      const matchesQuery =
        !q ||
        title.toLowerCase().includes(q) ||
        summary.toLowerCase().includes(q) ||
        detail.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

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
          className="pointer-events-none absolute -right-24 -top-20 h-96 w-96 rounded-full bg-[#06b6d4]/20 blur-[110px]"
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
            <span className="text-[#9ee034]">Services</span>
          </nav>

          <span className="eyebrow-pill eyebrow-pill-dark mb-5">
            Our services
          </span>

          <h1 className="mb-5 max-w-4xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Software development &amp; IT services for{" "}
            <span className="text-gradient-brand">ambitious teams</span>.
          </h1>

          <p className="m-0 max-w-2xl text-lg leading-7 text-slate-300">
            End-to-end capabilities from strategy and engineering to QA,
            analytics, cybersecurity and measurable growth.
          </p>
        </div>
      </section>

      {/* Interactive Filter + Service Grid */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20">
        <div className="section-shell">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-pill eyebrow-pill-light mb-3">
                What we deliver
              </span>
              <h2 className="mb-2 text-3xl font-extrabold text-[#071d38] sm:text-4xl">
                End-to-end digital services under one roof.
              </h2>
              <p className="m-0 text-sm text-slate-600 sm:text-base">
                Filter by capability or search to quickly find the right team
                for your project.
              </p>
            </div>

            {/* Live Search */}
            <div className="relative w-full max-w-xs">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services..."
                aria-label="Search services"
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-9 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Category Pills */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
                    active
                      ? "border-[#071d38] bg-[#071d38] text-[#9ee034] shadow-md"
                      : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filteredServices.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <p className="mb-3 text-lg font-bold text-[#071d38]">
                No matching services found
              </p>
              <p className="mb-5 text-sm text-slate-500">
                Try clearing the search query or selecting &quot;All&quot;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="btn-navy"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredServices.map(([number, title, summary, , image]) => (
                <SpotlightCard
                  key={title}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(7,21,38,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-[0_22px_50px_rgba(7,21,38,0.12)]"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={asset(image)}
                      alt={title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041020]/65 via-transparent to-transparent" />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded-lg bg-[#041020]/75 px-2.5 py-1 text-xs font-extrabold text-[#9ee034] backdrop-blur-md">
                      {number}
                    </span>
                    <span className="absolute bottom-3 left-3.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#071d38] backdrop-blur-sm">
                      {serviceCategoryMap[title]}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="mb-2 text-lg font-extrabold text-[#071d38] group-hover:text-blue-700">
                        {title}
                      </h3>
                      <p className="mb-5 text-sm leading-6 text-slate-600">
                        {summary}
                      </p>
                    </div>

                    <Link
                      to={getServiceUrl(title)}
                      className="inline-flex w-fit items-center gap-1.5 text-sm font-bold text-blue-700 transition group-hover:text-[#071d38]"
                    >
                      Explore details
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Metrics Band */}
      <section className="bg-[#061426] py-14 text-white">
        <div className="section-shell grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map(({ value, label, icon: Icon }) => (
            <SpotlightCard
              key={label}
              variant="dark"
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center"
            >
              <span className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#9ee034]">
                <Icon size={19} />
              </span>
              <strong
                className="count-number block text-4xl font-extrabold text-gradient-brand"
                data-count={value}
              >
                0+
              </strong>
              <span className="mt-2 block text-sm font-semibold text-slate-300">
                {label}
              </span>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section className="bg-white py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              Service packages
            </span>
            <h2 className="mb-3 text-3xl font-extrabold text-[#071d38] sm:text-4xl">
              Choose support based on your business stage.
            </h2>
            <p className="m-0 text-base text-slate-600">
              Work with Logicbridge as a focused project team or a long-term
              technology partner.
            </p>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {packages.map((pkg, idx) => (
              <SpotlightCard
                key={pkg.name}
                className="rounded-2xl border border-slate-200 bg-[#f4f8fc] p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-lg"
              >
                <span className="mb-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
                  0{idx + 1} · {pkg.tag}
                </span>
                <h3 className="mb-2 text-xl font-extrabold text-[#071d38]">
                  {pkg.name}
                </h3>
                <p className="m-0 text-sm leading-6 text-slate-600">
                  {pkg.text}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#f4f8fc] py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              How we work
            </span>
            <h2 className="text-3xl font-extrabold text-[#071d38] sm:text-4xl">
              Simple process, professional execution.
            </h2>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {processSteps.map(([title, text], index) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <strong className="mb-3 block text-3xl font-extrabold text-gradient-navy">
                  {String(index + 1).padStart(2, "0")}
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

      {/* Industries */}
      <section className="bg-white py-16">
        <div className="section-shell flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-md">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              Industries we support
            </span>
            <h2 className="m-0 text-2xl font-extrabold text-[#071d38] sm:text-3xl">
              Digital solutions for practical business operations.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-slate-200 bg-[#f4f8fc] px-4 py-2 text-sm font-bold text-[#071d38] transition hover:border-blue-300 hover:bg-blue-50"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#071d38] via-[#0d355e] to-[#0b5c72] py-16 text-white">
        <div className="section-shell flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-dark mb-3">
              Need a technology partner?
            </span>
            <h2 className="mb-2 text-3xl font-extrabold text-white">
              Let us help you choose the right service for your project.
            </h2>
            <p className="m-0 text-sm text-slate-200 sm:text-base">
              Call{" "}
              <a
                href={`tel:+91${company.phone}`}
                className="font-bold text-[#9ee034] hover:underline"
              >
                +91 {company.phone}
              </a>{" "}
              or email{" "}
              <a
                href={`mailto:${company.hrEmail}`}
                className="font-bold text-[#9ee034] hover:underline"
              >
                {company.hrEmail}
              </a>
              .
            </p>
          </div>
          <Link className="btn-lime shrink-0" to="/contact">
            Contact Us
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
