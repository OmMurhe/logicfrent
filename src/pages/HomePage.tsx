import MainLayout from "../components/layout/MainLayout";
import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import ProductsSection from "../components/home/ProductsSection";
import ApproachSection from "../components/home/ApproachSection";
import ProofBand from "../components/home/ProofBand";
import IndustriesSection from "../components/home/IndustriesSection";
import DeliveryModels from "../components/home/DeliveryModels";
import WhyPartner from "../components/home/WhyPartner";
import AboutSection from "../components/home/AboutSection";
import CareersCta from "../components/home/CareersCta";
import ContactSection from "../components/home/ContactSection";
import { Compass, Cpu, Rocket } from "lucide-react";

const pillars = [
  {
    icon: Compass,
    title: "Strategy First",
    text: "Clear scope, roadmap and priorities before a single line of code is written.",
  },
  {
    icon: Cpu,
    title: "Clean Engineering",
    text: "Maintainable apps, APIs, dashboards and QA built to scale smoothly.",
  },
  {
    icon: Rocket,
    title: "Continuous Growth",
    text: "Security checks, reporting and ongoing enhancements after launch.",
  },
];

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />

      {/* Crisp interactive value intro */}
      <section className="relative overflow-hidden bg-[#f4f8fc] py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="bg-grid-light pointer-events-none absolute inset-0 opacity-60"
        />
        <div className="section-shell relative">
          <div
            data-reveal
            className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <span className="eyebrow-pill eyebrow-pill-light mb-4">
                From working tools to connected systems
              </span>

              <h2 className="text-3xl font-extrabold leading-[1.12] text-[#071d38] sm:text-4xl lg:text-[2.85rem]">
                Your business does not need more disconnected software.{" "}
                <span className="text-gradient-navy">
                  It needs a reliable technology partner.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-7 text-slate-600 sm:text-lg">
                We combine practical engineering with business-first delivery so
                your applications, data, marketing and security work together.
                The result is faster launches, better visibility, stronger
                quality and systems your teams can trust.
              </p>
            </div>
          </div>

          <div
            data-reveal
            className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {pillars.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_8px_28px_rgba(7,21,38,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(7,21,38,0.09)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#071d38] to-[#1656d9] text-[#9ee034] shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="mb-1 text-lg font-extrabold text-[#071d38]">
                    {title}
                  </h3>
                  <p className="m-0 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesSection />
      <ProductsSection />
      <ApproachSection />
      <ProofBand />
      <DeliveryModels />
      <WhyPartner />
      <IndustriesSection />
      <AboutSection />
      <CareersCta />
      <ContactSection />
    </MainLayout>
  );
}
