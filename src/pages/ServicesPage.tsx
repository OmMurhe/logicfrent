import { useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../shared";
import { company } from "../constants/company";
import {
  services,
  getServiceUrl,
} from "../constants/serviceCatalog";

const packages = [
  [
    "Startup Launch",
    "Landing page, website, enquiry forms, basic SEO setup and launch support for new companies.",
  ],
  [
    "Business Automation",
    "Internal portals, dashboards, workflows and reports that reduce manual follow-up.",
  ],
  [
    "Managed IT Delivery",
    "Ongoing development, testing, security, analytics and digital marketing support for growing teams.",
  ],
];

const processSteps = [
  [
    "Understand",
    "We map goals, users, priorities, risks and expectations.",
  ],
  [
    "Plan",
    "We define scope, design direction, delivery milestones and success measures.",
  ],
  [
    "Build",
    "We execute through development, QA reviews, updates and feedback.",
  ],
  [
    "Support",
    "We launch, monitor, secure and improve the product.",
  ],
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
  ["10", "Satisfied People"],
  ["20", "Expert Member"],
  ["10", "Successful Projects"],
  ["2", "Award Winning"],
];

export default function ServicesPage() {
  const [active, setActive] = useState(services[0][1]);

  return (
    <>
      <section className="page-hero compact-page-hero services-hero">
        <p className="eyebrow">Our services</p>

        <h1>
          Software development and IT services for ambitious teams.
        </h1>

        <p>Home / Services</p>
      </section>

      <section className="section-pad services-intro">
        <div className="section-heading wide">
          <p className="eyebrow">What we deliver</p>

          <h2>End-to-end digital services under one roof.</h2>

          <p>
            Logicbridge helps businesses plan, design, build,
            test, secure, launch and grow digital products
            with a practical delivery model.
          </p>
        </div>

        <div className="service-tile-grid">
          {services.map(([number, title, summary, , image]) => (
            <article
              className={`service-tile ${
                active === title ? "active" : ""
              }`}
              key={title}
              onMouseEnter={() => setActive(title)}
            >
              <img src={asset(image)} alt="" />

              <div className="service-icon">{number}</div>

              <h3>{title}</h3>

              <p>{summary}</p>

              <Link
                className="read-more-link"
                to={getServiceUrl(title)}
              >
                Read more
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="proof-band dark-metrics">
        <div className="metrics-grid">
          {metrics.map(([value, label]) => (
            <div className="metric-card" key={label}>
              <strong
                className="count-number"
                data-count={value}
              >
                0+
              </strong>

              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad detail-band">
        <div className="section-heading wide">
          <p className="eyebrow">Service packages</p>

          <h2>Choose support based on your business stage.</h2>

          <p>
            Every business has a different starting point,
            so Logicbridge can work as a focused project team
            or as a long-term technology partner.
          </p>
        </div>

        <div className="info-card-grid">
          {packages.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad service-process">
        <div className="section-heading wide">
          <p className="eyebrow">How we work</p>

          <h2>Simple process, professional execution.</h2>
        </div>

        <div className="process-grid">
          {processSteps.map(([title, text], index) => (
            <article key={title}>
              <strong>
                {String(index + 1).padStart(2, "0")}
              </strong>

              <h3>{title}</h3>

              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad industry-strip">
        <div>
          <p className="eyebrow">Industries we support</p>

          <h2>
            Digital solutions for practical business operations.
          </h2>
        </div>

        <div className="pill-list">
          {industries.map((industry) => (
            <span key={industry}>{industry}</span>
          ))}
        </div>
      </section>

      <section className="section-pad service-cta">
        <div>
          <p className="eyebrow">Need a technology partner?</p>

          <h2>
            Let us help you choose the right service for your project.
          </h2>

          <p>
            Call us at{" "}
            <a href={`tel:+91${company.phone}`}>
              +91 {company.phone}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${company.hrEmail}`}>
              {company.hrEmail}
            </a>.
          </p>
        </div>

        <Link className="button primary" to="/contact">
          Contact Us
        </Link>
      </section>
    </>
  );
}