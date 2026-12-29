import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { asset } from "../shared";
import { company } from "../constants/company";
import { serviceDetails } from "../constants/serviceDetails";
import {
  services,
  getServiceSlug,
  getServiceUrl,
} from "../constants/serviceCatalog";
import SpotlightCard from "../components/common/SpotlightCard";

export default function ServiceDetailPage() {
  const { slug = "application-development" } = useParams();
  const service =
    services.find((item) => getServiceSlug(item[1]) === slug) || services[0];
  const [number, title, summary, detail] = service;
  const detailData =
    serviceDetails[getServiceSlug(title)] ||
    serviceDetails["application-development"];
  const relatedServices = services
    .filter((item) => item[1] !== title)
    .slice(0, 3);

  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setActiveStep(0);
  }, [slug]);

  const currentWorkflow = detailData.workflow[activeStep] || detailData.workflow[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#041020] via-[#071d38] to-[#0b355c] py-16 text-white lg:py-22">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#9ee034]/15 blur-[120px]"
        />

        <div className="section-shell relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-300"
            >
              <Link to="/" className="hover:text-[#9ee034]">
                Home
              </Link>
              <ChevronRight size={14} className="text-slate-500" />
              <Link to="/services" className="hover:text-[#9ee034]">
                Services
              </Link>
              <ChevronRight size={14} className="text-slate-500" />
              <span className="text-[#9ee034]">{title}</span>
            </nav>

            <span className="eyebrow-pill eyebrow-pill-dark mb-4">
              <Sparkles size={13} />
              Service Detail · {number}
            </span>

            <h1 className="mb-5 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl">
              {title}
            </h1>

            <p className="mb-8 text-base leading-7 text-slate-300 sm:text-lg">
              {detailData.intro}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                className="btn-lime"
                to={`/contact?service=${encodeURIComponent(title)}`}
              >
                Start Enquiry
                <ArrowRight size={16} />
              </Link>
              <Link className="btn-glass" to="/services">
                <ArrowLeft size={16} />
                All Services
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#06b6d4]/25 to-[#9ee034]/20 blur-xl"
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/18 shadow-[0_28px_72px_rgba(0,0,0,0.4)]">
              <img
                src={asset(detailData.image)}
                alt={`${title} service visual`}
                className="h-[340px] w-full object-cover sm:h-[410px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-3xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              What this service includes
            </span>
            <h2 className="mb-3 text-2xl font-extrabold text-[#071d38] sm:text-4xl">
              {summary}
            </h2>
            <p className="m-0 text-base leading-7 text-slate-600">{detail}</p>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {detailData.includes.map((item) => (
              <SpotlightCard
                key={item}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              >
                <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-700">
                  <CheckCircle2 size={18} />
                </span>
                <p className="m-0 text-sm font-semibold leading-5 text-slate-800">
                  {item}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Workflow Tabs */}
      <section className="bg-white py-16 lg:py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              How we work in {title}
            </span>
            <h2 className="m-0 text-3xl font-extrabold text-[#071d38] sm:text-4xl">
              A clear delivery method from requirement to improvement.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {detailData.workflow.map(([step, heading, text], idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#071d38] bg-[#071d38] text-white shadow-[0_14px_34px_rgba(7,29,56,0.2)]"
                      : "border-slate-200 bg-[#f4f8fc] text-[#071d38] hover:border-blue-300 hover:bg-white"
                  }`}
                >
                  <strong
                    className={`mb-2 block text-2xl font-extrabold ${
                      isSelected ? "text-[#9ee034]" : "text-blue-600"
                    }`}
                  >
                    {step}
                  </strong>
                  <h3
                    className={`mb-1.5 text-lg font-extrabold ${
                      isSelected ? "text-white" : "text-[#071d38]"
                    }`}
                  >
                    {heading}
                  </h3>
                  <p
                    className={`m-0 text-xs leading-5 ${
                      isSelected ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {text}
                  </p>
                </button>
              );
            })}
          </div>

          {currentWorkflow && (
            <div
              key={currentWorkflow[0]}
              className="animate-lb-fade-up mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 text-sm text-slate-700"
            >
              <strong className="mr-2 text-[#071d38]">
                Step {currentWorkflow[0]} — {currentWorkflow[1]}:
              </strong>
              {currentWorkflow[2]}
            </div>
          )}
        </div>
      </section>

      {/* Outcomes */}
      <section className="bg-gradient-to-r from-[#071d38] to-[#0e3f69] py-16 text-white">
        <div className="section-shell flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <span className="eyebrow-pill eyebrow-pill-dark mb-3">
              Business outcomes
            </span>
            <h2 className="m-0 text-3xl font-extrabold text-white">
              What your team can expect.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {detailData.outcomes.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-bold text-white backdrop-blur-sm"
              >
                <CheckCircle2 size={16} className="text-[#9ee034]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20">
        <div className="section-shell">
          <div data-reveal className="mb-10 max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-light mb-3">
              Related services
            </span>
            <h2 className="m-0 text-3xl font-extrabold text-[#071d38]">
              Explore connected Logicbridge services.
            </h2>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {relatedServices.map((item) => (
              <SpotlightCard
                key={item[1]}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
              >
                <div>
                  <span className="mb-2 block text-xs font-extrabold text-blue-600">
                    {item[0]}
                  </span>
                  <h3 className="mb-2 text-xl font-extrabold text-[#071d38]">
                    {item[1]}
                  </h3>
                  <p className="mb-5 text-sm leading-6 text-slate-600">
                    {item[2]}
                  </p>
                </div>
                <Link
                  to={getServiceUrl(item[1])}
                  className="inline-flex w-fit items-center gap-1.5 text-sm font-bold text-blue-700 group-hover:text-[#071d38]"
                >
                  View details
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#041020] py-16 text-white">
        <div className="section-shell flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="eyebrow-pill eyebrow-pill-dark mb-3">
              Ready to discuss {title}?
            </span>
            <h2 className="mb-2 text-3xl font-extrabold text-white">
              Tell us your requirement and we will guide the right next step.
            </h2>
            <p className="m-0 text-sm text-slate-300">
              Email{" "}
              <a
                href={`mailto:${company.hrEmail}`}
                className="font-bold text-[#9ee034] hover:underline"
              >
                {company.hrEmail}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:+91${company.phone}`}
                className="font-bold text-[#9ee034] hover:underline"
              >
                +91 {company.phone}
              </a>
              .
            </p>
          </div>
          <Link
            className="btn-lime shrink-0"
            to={`/contact?service=${encodeURIComponent(title)}`}
          >
            Contact Us
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
