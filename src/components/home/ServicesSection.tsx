import { useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../../shared";

const services = [
  {
    id: "application",
    title: "Application Development",
    summary: "Custom web portals, business applications, dashboards and API systems built for performance and long-term maintainability.",
    image: asset("photos/web-development.jpg"),
  },
  {
    id: "qa",
    title: "Testing & QA",
    summary: "Manual testing, automation planning, regression cycles and release checks that help reduce production risk.",
    image: asset("photos/digital-workspace.jpg"),
  },
  {
    id: "project",
    title: "Project Management",
    summary: "Sprint planning, coordination, reporting and governance to keep clients, developers and stakeholders aligned.",
    image: asset("photos/strategy-meeting.jpg"),
  },
  {
    id: "analytics",
    title: "BigData Analytics",
    summary: "Data pipelines, dashboards and reporting systems that turn operational data into clear decisions.",
    image: asset("photos/data-analytics.jpg"),
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    summary: "SEO, campaigns, content support and lead-generation workflows connected to measurable business outcomes.",
    image: asset("photos/ui-ux-design.jpg"),
  },
  {
    id: "staffing",
    title: "IT Staffing",
    summary: "Technology resource support for development, QA, analytics, project coordination and digital operations.",
    image: asset("photos/team-engineering.jpg"),
  },
  {
    id: "security",
    title: "Cyber Security",
    summary: "Practical security reviews, access controls, vulnerability checks and safer application delivery practices.",
    image: asset("photos/cyber-security.jpg"),
  },
  {
    id: "mobile",
    title: "Mobile App",
    summary: "Android and iOS app experiences for customer portals, internal tools and digital product ideas.",
    image: asset("photos/mobile-app.jpg"),
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState(services[0]);

  return (
    <section id="services" className="section-pad services">
      <div className="section-heading wide">
        <p className="eyebrow">How we help</p>

        <h2>Services for modern digital businesses</h2>

        <p>
          Choose one focused service or bring us in as a
          delivery partner across the full software lifecycle.
        </p>
      </div>

      <div className="dynamic-services">
        <div className="service-menu">
          {services.slice(0, 7).map((service, index) => (
            <button
              key={service.id}
              className={active.id === service.id ? "active" : ""}
              type="button"
              onClick={() => setActive(service)}
            >
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              {service.title}
            </button>
          ))}
        </div>

        <article className="service-feature">
          <img src={active.image} alt="" />

          <div>
            <p className="eyebrow">Featured service</p>

            <h3>{active.title}</h3>

            <p>{active.summary}</p>

            <Link className="text-link" to="/services">
              View full services page
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}