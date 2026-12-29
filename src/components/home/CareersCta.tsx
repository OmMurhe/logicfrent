import { ArrowRight, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

const openFocus = [
  "Developers",
  "QA Engineers",
  "Data Analysts",
  "Cyber Security",
  "Digital Marketers",
  "Project Coordinators",
];

export default function CareersCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#071d38] via-[#0c355d] to-[#0a5b70] py-16 text-white lg:py-20">
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full bg-[#9ee034]/20 blur-[90px]"
      />

      <div
        data-reveal
        className="section-shell relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"
      >
        <div className="max-w-2xl">
          <span className="eyebrow-pill eyebrow-pill-dark mb-4">
            <Briefcase size={13} />
            Careers
          </span>

          <h2 className="mb-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Build meaningful software with a growing technology team.
          </h2>

          <p className="mb-5 text-base leading-7 text-slate-200">
            We welcome builders who ask sharp questions, take ownership and care
            about shipping practical software for real businesses.
          </p>

          <div className="flex flex-wrap gap-2">
            {openFocus.map((role) => (
              <span
                key={role}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        <Link
          className="btn-lime group shrink-0 px-7"
          to="/careers"
        >
          Visit Careers Page
          <ArrowRight
            size={17}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
