import { Link } from "react-router-dom";

export default function CareersCta() {
  return (
    <section className="section-pad careers-cta">
      <div>
        <p className="eyebrow">Careers</p>

        <h2>
          Build meaningful software with a growing technology team.
        </h2>

        <p>
          We welcome developers, QA engineers, analysts,
          cybersecurity specialists, digital marketers and
          project coordinators who care about practical delivery.
        </p>
      </div>

      <Link className="button primary" to="/careers">
        Visit Careers Page
      </Link>
    </section>
  );
}