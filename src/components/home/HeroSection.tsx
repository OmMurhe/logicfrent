import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import { asset } from "../../shared";
import { services } from "../../constants/services";

const heroSlides = [
  {
    eyebrow: "Software systems engineered for measurable growth",
    titlePrefix: "Build the digital bridge between your ",
    titleHighlight: "business goals",
    titleSuffix: " and technology execution.",
    text: "Logicbridge helps organizations plan, build, secure and grow modern software platforms with practical engineering and transparent delivery.",
    image: asset("photos/team-engineering.jpg"),
    badgeTitle: "Full-Stack Execution",
    badgeValue: "Plan · Build · Test · Grow",
    metricLabel: "Core Capabilities",
    metricValue: "8 Services",
  },
  {
    eyebrow: "Digital delivery with clarity",
    titlePrefix: "From first idea to ",
    titleHighlight: "production launch",
    titleSuffix: " with the right team beside you.",
    text: "We combine development, QA, analytics, cybersecurity, marketing and project management so every release ships with clear business purpose.",
    image: asset("photos/web-development.jpg"),
    badgeTitle: "Release Confidence",
    badgeValue: "QA-First Delivery Flow",
    metricLabel: "Expert Team",
    metricValue: "20+ Members",
  },
  {
    eyebrow: "Better systems, better decisions",
    titlePrefix: "Connect applications, ",
    titleHighlight: "data & operations",
    titleSuffix: " into one reliable flow.",
    text: "Our team helps you move from disconnected tools to stable platforms, useful dashboards and workflows your teams can trust every day.",
    image: asset("photos/data-analytics.jpg"),
    badgeTitle: "Actionable Visibility",
    badgeValue: "Live Analytics & KPIs",
    metricLabel: "Response SLA",
    metricValue: "Within 24h",
  },
];

const SLIDE_DURATION_MS = 6500;

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = heroSlides[active];

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % heroSlides.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [active, paused]);

  const goPrev = () =>
    setActive((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  const goNext = () => setActive((c) => (c + 1) % heroSlides.length);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#041020] via-[#071d38] to-[#0b355c] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ambient grid & glowing orbs */}
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#06b6d4]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-[380px] w-[380px] rounded-full bg-[#9ee034]/15 blur-[110px]"
      />

      <div className="section-shell relative grid min-h-[640px] grid-cols-1 items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div
            key={`copy-${active}`}
            className="animate-lb-fade-up"
          >
            <span className="eyebrow-pill eyebrow-pill-dark mb-6">
              <Sparkles size={13} />
              {slide.eyebrow}
            </span>

            <h1 className="mb-6 text-[2.45rem] font-extrabold leading-[1.06] tracking-tight text-white sm:text-[3.35rem] lg:text-[3.75rem]">
              {slide.titlePrefix}
              <span className="text-gradient-brand">
                {slide.titleHighlight}
              </span>
              {slide.titleSuffix}
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-[1.15rem]">
              {slide.text}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link className="btn-lime group" to="/contact">
              Start a Project
              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <Link className="btn-glass" to="/services">
              <Layers size={16} className="text-[#06b6d4]" />
              Explore Services
            </Link>
          </div>

          {/* Interactive trust row */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-300">
            {[
              "Transparent Weekly Sprints",
              "Dedicated QA & Security",
              "India-Based Delivery Team",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#9ee034]" />
                {item}
              </span>
            ))}
          </div>

          {/* Slide selector with progress bars */}
          <div
            className="mt-10 flex items-center gap-3"
            aria-label="Hero slide selector"
          >
            <div className="flex items-center gap-2">
              {heroSlides.map((item, index) => {
                const isActive = active === index;
                return (
                  <button
                    key={item.eyebrow}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Slide ${index + 1}`}
                    aria-pressed={isActive}
                    className={`relative h-10 overflow-hidden rounded-full border text-xs font-extrabold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-24 border-[#9ee034]/60 bg-white/15 text-[#9ee034]"
                        : "w-10 border-white/20 bg-white/5 text-slate-300 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    <span className="relative z-10">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {isActive && !paused && (
                      <span
                        key={`prog-${active}`}
                        className="hero-progress-bar absolute inset-y-0 left-0 w-full bg-[#9ee034]/20"
                        style={{ animationDuration: `${SLIDE_DURATION_MS}ms` }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="ml-2 flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 transition hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <ChevronLeft size={17} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 transition hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Interactive Visual */}
        <div className="relative lg:col-span-5">
          {/* Glow ring behind card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#06b6d4]/25 via-transparent to-[#9ee034]/25 blur-xl"
          />

          <div className="relative overflow-hidden rounded-3xl border border-white/18 bg-[#071d38] shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <div className="relative h-[380px] sm:h-[440px]">
              <img
                key={`img-${active}`}
                src={slide.image}
                alt={slide.badgeTitle}
                className="h-full w-full object-cover animate-lb-scale-in"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041020]/95 via-[#041020]/30 to-transparent" />

              {/* Top floating glass badge */}
              <div className="animate-lb-float absolute right-4 top-4 rounded-2xl border border-white/20 bg-[#041020]/70 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#9ee034]/20 text-[#9ee034]">
                    <TrendingUp size={18} />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                      {slide.metricLabel}
                    </span>
                    <strong className="block text-base font-extrabold text-white">
                      {slide.metricValue}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Bottom glass caption panel */}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/18 bg-[#041020]/75 p-4 backdrop-blur-xl sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9ee034]">
                      <ShieldCheck size={14} />
                      {slide.badgeTitle}
                    </span>
                    <strong className="mt-1 block text-lg font-extrabold text-white sm:text-xl">
                      {slide.badgeValue}
                    </strong>
                  </div>
                  <Link
                    to="/services"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9ee034] text-[#041020] transition hover:scale-105"
                    aria-label="View all services"
                  >
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Floating mini pill at bottom-left */}
          <div className="animate-lb-float-delayed mt-4 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-xl sm:inline-flex lg:absolute lg:-bottom-5 lg:-left-8 lg:mt-0 lg:shadow-xl">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9ee034] animate-lb-pulse-dot" />
            Trusted by growing teams across India
          </div>
        </div>
      </div>

      {/* Interactive capability marquee strip */}
      <div className="relative overflow-hidden border-t border-white/10 bg-[#041020]/60 py-3.5 backdrop-blur-sm">
        <div className="animate-lb-marquee flex items-center gap-8">
          {[...services, ...services].map((service, idx) => (
            <Link
              key={`${service.id}-${idx}`}
              to={`/services/${service.slug}`}
              className="group inline-flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-300 transition-colors hover:text-[#9ee034]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4] transition-colors group-hover:bg-[#9ee034]" />
              {service.title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
