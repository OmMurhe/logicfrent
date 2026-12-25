import MainLayout from "../components/layout/MainLayout";
import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import ApproachSection from "../components/home/ApproachSection";
import ProofBand from "../components/home/ProofBand";
import IndustriesSection from "../components/home/IndustriesSection";
import DeliveryModels from "../components/home/DeliveryModels";
import WhyPartner from "../components/home/WhyPartner";
import AboutSection from "../components/home/AboutSection";
import CareersCta from "../components/home/CareersCta";
import ContactSection from "../components/home/ContactSection";

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />

      <section className="intro section-pad">
        <div className="section-heading">
          <p className="eyebrow">
            From working tools to connected systems
          </p>

          <h2>
            Your business does not need more disconnected
            software. It needs a reliable technology partner.
          </h2>
        </div>

        <p>
          We combine practical engineering with business-first
          delivery so your applications, data, marketing and
          security work together. The result is faster launches,
          better visibility, stronger quality and systems your
          teams can trust.
        </p>
      </section>

      <ServicesSection />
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