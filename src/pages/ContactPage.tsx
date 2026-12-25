import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { readApiResponse } from "../shared";
import { company } from "../constants/company";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const update = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };
  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus("Sending your enquiry...");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await readApiResponse(response);
      if (!response.ok || !result.ok)
        throw new Error(result.message || "Unable to send enquiry.");
      setStatus(result.message);
      setForm({ name: "", email: "", company: "", service: "", message: "" });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to send enquiry.";

      setStatus(`${message} You can also email ${company.adminEmail}.`);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <>
      <section className="page-hero compact-page-hero">
        <p className="eyebrow">Contact Us</p>
        <h1>We would love to help you plan your next digital project.</h1>
        <p>
          Reach out for application development, testing, analytics, cyber
          security, staffing and digital marketing support.
        </p>
      </section>
      <section className="section-pad contact-info-page">
        <div className="contact-info-card">
          <p className="eyebrow">Our location</p>
          <h2>Logicbridge Private Limited</h2>
          <p>
            <strong>Address:</strong> {company.address}
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${company.hrEmail}`}>{company.hrEmail}</a>
          </p>
          <p>
            <strong>Admin:</strong>{" "}
            <a href={`mailto:${company.adminEmail}`}>{company.adminEmail}</a>
          </p>
          <p>
            <strong>Website:</strong>{" "}
            <a href="http://www.logicbridgesoftware.com/">
              www.logicbridgesoftware.com
            </a>
          </p>
          <p>
            <strong>Phone:</strong>{" "}
            <a href={`tel:+91${company.phone}`}>+91 {company.phone}</a>
          </p>
        </div>
        <div className="map-panel">
          <iframe
            title="Logicbridge location map"
            src="https://www.google.com/maps?q=Plot%20No%2013%2C%20Bhagya%20Nagar%2C%20Aurangabad%2C%20Maharashtra%20431001&output=embed"
            loading="lazy"
          ></iframe>
        </div>
      </section>
      <section className="section-pad detail-band contact-help">
        <div className="section-heading wide">
          <p className="eyebrow">How we can help</p>
          <h2>
            Share the stage of your project and we will guide the next step.
          </h2>
        </div>
        <div className="info-card-grid">
          <article>
            <h3>New project enquiry</h3>
            <p>
              Send your idea, expected features, budget range and preferred
              timeline. We will help you shape the right scope.
            </p>
          </article>
          <article>
            <h3>Existing system support</h3>
            <p>
              Need improvements, testing, reporting or maintenance? Share your
              current website/app details and priority issues.
            </p>
          </article>
          <article>
            <h3>Hiring and partnership</h3>
            <p>
              For career and staffing requests, contact HR with your role,
              experience, location and notice period.
            </p>
          </article>
        </div>
      </section>
      <section className="section-pad contact-section">
        <div className="contact-form-wrap">
          <div className="section-heading">
            <p className="eyebrow">Get in touch</p>
            <h2>Tell us what you want to build.</h2>
            <p>
              Send a quick project note and our team will respond as soon as
              possible.
            </p>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <div className="form-row">
              <label>
                <span>Your name</span>
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={update}
                  required
                />
              </label>
              <label>
                <span>Email address</span>
                <input
                  name="email"
                  type="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={update}
                  required
                />
              </label>
            </div>
            <label>
              <span>Company name</span>
              <input
                name="company"
                type="text"
                placeholder="Company name"
                value={form.company}
                onChange={update}
              />
            </label>
            <label>
              <span>Service needed</span>
              <select
                name="service"
                value={form.service}
                onChange={update}
                required
              >
                <option value="">Service needed...</option>
                <option>Web Development</option>
                <option>Mobile App</option>
                <option>UI/UX Design</option>
                <option>Full Project</option>
              </select>
            </label>
            <label>
              <span>Project details</span>
              <textarea
                name="message"
                rows={6}
                placeholder="Tell us about your project..."
                value={form.message}
                onChange={update}
                required
              />
            </label>
            <button
              className="button form-submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send message >"}
            </button>
            {status && <p className="form-status">{status}</p>}
          </form>
        </div>
      </section>
    </>
  );
}
