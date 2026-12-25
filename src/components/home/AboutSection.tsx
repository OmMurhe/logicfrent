import { asset } from "../../shared";
import { company } from "../../constants/company";
import { services } from "../../constants/services";

export default function AboutSection() {
  return (
    <section id="leadership" className="section-pad company-section">
      <div className="section-heading wide">
        <p className="eyebrow">About Logicbridge</p>

        <h2>
          Technology delivery that stays practical,
          transparent and business-first.
        </h2>

        <p>
          Logicbridge Private Limited helps businesses convert
          ideas into reliable digital products through planning,
          engineering, testing, analytics, security and marketing support.
        </p>
      </div>

      <div className="company-grid">
        <article className="company-card primary-company-card">
          <img
            className="company-card-image"
            src={asset("photos/digital-workspace.jpg")}
            alt="Digital product workspace"
          />

          <p className="eyebrow">Company profile</p>

          <h3>
            End-to-end technology execution from one dependable team.
          </h3>

          <p>
            We work with growing businesses that need clear
            communication, disciplined delivery and systems that
            can scale. Our delivery model combines product thinking,
            modern development, QA, analytics and security so each
            project moves from concept to launch with fewer surprises.
          </p>

          <div className="company-tags">
            {services.slice(0, 7).map((service) => (
              <span key={service.id}>{service.title}</span>
            ))}
          </div>
        </article>

        <article className="company-card">
          <p className="eyebrow">Why teams choose us</p>

          <h3>Focused delivery, not unnecessary complexity.</h3>

          <p>
            Our team keeps requirements clear, progress visible
            and quality checks active through the project lifecycle.
            We support both new product builds and improvement
            work for existing systems.
          </p>

          <p>
            Best fit: business websites, internal portals, mobile
            apps, dashboards, automation workflows, QA support,
            digital campaigns and managed technology delivery.
          </p>
        </article>

        <article className="company-card dark-card">
          <p className="eyebrow">Registered location</p>

          <h3>Logicbridge Private Limited</h3>

          <p>{company.address}</p>
        </article>

        <article className="company-card">
          <p className="eyebrow">Quick contact</p>

          <h3>{company.website}</h3>

          <p>
            HR:{" "}
            <a href={`mailto:${company.hrEmail}`}>
              {company.hrEmail}
            </a>
          </p>

          <p>
            Phone:{" "}
            <a href={`tel:+91${company.phone}`}>
              +91 {company.phone}
            </a>
          </p>
        </article>
      </div>
    </section>
  );
}