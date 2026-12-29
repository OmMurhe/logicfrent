import { ArrowRight, Check, Compass, Layers, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import SpotlightCard from "../common/SpotlightCard";

const models = [
  {
    number: "01",
    title: "Discovery Sprint",
    tagline: "Best for new ideas & MVPs",
    icon: Compass,
    popular: false,
    text: "For new ideas that need clarity before development starts. We shape scope, user flows, priorities and a practical first release plan.",
    features: [
      "Goal & stakeholder alignment",
      "UX flow & architecture blueprint",
      "Prioritized MVP estimate",
    ],
    ctaLabel: "Plan a Sprint",
    serviceParam: "Full Project",
  },
  {
    number: "02",
    title: "Dedicated Delivery",
    tagline: "Most popular for active builds",
    icon: Layers,
    popular: true,
    text: "For businesses that need a steady technology team for web, mobile, QA, data, security and project coordination.",
    features: [
      "Cross-functional delivery pod",
      "Weekly demos & QA gates",
      "Transparent sprint reporting",
    ],
    ctaLabel: "Start Dedicated Team",
    serviceParam: "Web Development",
  },
  {
    number: "03",
    title: "Growth Support",
    tagline: "For live products & scale",
    icon: TrendingUp,
    popular: false,
    text: "For existing products that need improvements, performance fixes, reporting, campaigns, automation and ongoing enhancements.",
    features: [
      "Feature upgrades & bug fixes",
      "Analytics, SEO & automation",
      "Security & performance audits",
    ],
    ctaLabel: "Scale Your Product",
    serviceParam: "UI/UX Design",
  },
];

export default function DeliveryModels() {
  return (
    <section className="relative overflow-hidden bg-[#f4f8fc] py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="bg-grid-light pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="section-shell relative">
        <div data-reveal className="mb-12 max-w-2xl">
          <span className="eyebrow-pill eyebrow-pill-light mb-4">
            Engagement models
          </span>

          <h2 className="mb-4 text-3xl font-extrabold leading-tight text-[#071d38] sm:text-4xl lg:text-5xl">
            Flexible support for every stage of your digital journey.
          </h2>

          <p className="m-0 text-base leading-7 text-slate-600 sm:text-lg">
            Start small with a focused plan, or bring Logicbridge in as a
            long-term technology partner for continuous delivery.
          </p>
        </div>

        <div
          data-reveal
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {models.map(
            ({
              number,
              title,
              tagline,
              icon: Icon,
              popular,
              text,
              features,
              ctaLabel,
              serviceParam,
            }) => (
              <SpotlightCard
                key={title}
                variant={popular ? "dark" : "light"}
                className={`group flex flex-col justify-between rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                  popular
                    ? "border-[#0f3460] bg-gradient-to-br from-[#071d38] via-[#0b2a4d] to-[#0f3e69] text-white shadow-[0_24px_60px_rgba(7,29,56,0.28)]"
                    : "border-slate-200 bg-white text-[#071d38] shadow-[0_12px_34px_rgba(7,21,38,0.06)] hover:border-blue-300 hover:shadow-[0_20px_50px_rgba(7,21,38,0.11)]"
                }`}
              >
                <div>
                  <div className="mb-6 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                        popular
                          ? "bg-[#9ee034] text-[#041020]"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      <Icon size={22} />
                    </span>

                    {popular ? (
                      <span className="rounded-full border border-[#9ee034]/40 bg-[#9ee034]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9ee034]">
                        Popular Choice
                      </span>
                    ) : (
                      <span className="text-2xl font-extrabold text-slate-300">
                        {number}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mb-1 text-xs font-bold uppercase tracking-wider ${
                      popular ? "text-[#22d3ee]" : "text-blue-600"
                    }`}
                  >
                    {tagline}
                  </p>
                  <h3
                    className={`mb-3 text-2xl font-extrabold ${
                      popular ? "text-white" : "text-[#071d38]"
                    }`}
                  >
                    {title}
                  </h3>
                  <p
                    className={`mb-6 text-sm leading-6 ${
                      popular ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {text}
                  </p>

                  <ul className="mb-8 flex list-none flex-col gap-3 p-0">
                    {features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-center gap-2.5 text-sm font-medium ${
                          popular ? "text-slate-200" : "text-slate-700"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            popular
                              ? "bg-[#9ee034]/20 text-[#9ee034]"
                              : "bg-emerald-500/15 text-emerald-700"
                          }`}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(serviceParam)}`}
                  className={
                    popular
                      ? "btn-lime w-full justify-center"
                      : "inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 text-sm font-bold text-[#071d38] transition hover:border-[#071d38] hover:bg-[#071d38] hover:text-white"
                  }
                >
                  {ctaLabel}
                  <ArrowRight size={15} />
                </Link>
              </SpotlightCard>
            )
          )}
        </div>
      </div>
    </section>
  );
}
