import { Link, useParams } from "react-router-dom";
import { asset } from "../shared";
import { company } from "../constants/company";
import { serviceDetails } from "../constants/serviceDetails";
import {
  services,
  getServiceSlug,
  getServiceUrl,
} from "../constants/serviceCatalog";
export default function ServiceDetailPage() {
  const { slug = "application-development" } = useParams();
  const service = services.find((item) => getServiceSlug(item[1]) === slug) || services[0];
  const [number, title, summary, detail] = service;
  const detailData = serviceDetails[getServiceSlug(title)] || serviceDetails["application-development"];
  const relatedServices = services.filter((item) => item[1] !== title).slice(0, 3);
  return (
    <>
      <section className="service-detail-hero">
        <div>
          <p className="eyebrow">Service detail / {number}</p>
          <h1>{title}</h1>
          <p>{detailData.intro}</p>
          <div className="hero-actions">
            <Link className="button primary" to="/contact">
              Start enquiry
            </Link>
            <Link className="button secondary" to="/services">
              Back to services
            </Link>
          </div>
        </div>
        <img src={asset(detailData.image)} alt={`${title} service visual`} />
      </section>

      <section className="section-pad detail-band">
        <div className="section-heading wide">
          <p className="eyebrow">What this service includes</p>
          <h2>{summary}</h2>
          <p>{detail}</p>
        </div>
        <div className="deliverable-grid">
          {detailData.includes.map((item) => <article key={item}><span>OK</span><p>{item}</p></article>)}
        </div>
      </section>

      <section className="section-pad service-process">
        <div className="section-heading wide">
          <p className="eyebrow">How we work in {title}</p>
          <h2>A clear delivery method from requirement to improvement.</h2>
        </div>
        <div className="process-grid">
          {detailData.workflow.map(([step, heading, text]) => (
            <article key={step}><strong>{step}</strong><h3>{heading}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="section-pad outcome-section">
        <div>
          <p className="eyebrow">Business outcomes</p>
          <h2>What your team can expect.</h2>
        </div>
        <div className="outcome-list">
          {detailData.outcomes.map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="section-pad detail-band">
        <div className="section-heading wide">
          <p className="eyebrow">Related services</p>
          <h2>Explore connected Logicbridge services.</h2>
        </div>
        <div className="info-card-grid">
          {relatedServices.map((item) => <article key={item[1]}><h3>{item[1]}</h3><p>{item[2]}</p><Link className="text-link" to={getServiceUrl(item[1])}>View details</Link></article>)}
        </div>
      </section>

      <section className="section-pad service-cta">
        <div>
          <p className="eyebrow">Ready to discuss {title}?</p>
          <h2>Tell us your requirement and we will guide the right next step.</h2>
          <p>Email <a href={`mailto:${company.adminEmail}`}>{company.adminEmail}</a> or call <a href={`tel:+91${company.phone}`}>+91 {company.phone}</a>.</p>
        </div>
        <Link className="button primary" to="/contact">
          Contact Us
        </Link>
      </section>
    </>
  );
}
