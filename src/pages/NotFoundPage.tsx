import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-[#041020] py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50"
      />
      <div className="section-shell relative mx-auto max-w-2xl text-center">
        <span className="eyebrow-pill eyebrow-pill-dark mb-6">
          <Compass size={13} />
          Page not found
        </span>

        <p className="m-0 text-7xl font-extrabold leading-none text-gradient-brand sm:text-8xl">
          404
        </p>

        <h1 className="mb-4 mt-6 text-3xl font-extrabold sm:text-4xl">
          This page doesn&apos;t exist.
        </h1>

        <p className="mb-8 text-base leading-7 text-slate-300">
          The link may be outdated or the address may have changed. Head back
          to the homepage or explore our services.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn-lime">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <Link to="/contact" className="btn-glass">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
