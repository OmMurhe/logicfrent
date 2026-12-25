import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { readApiResponse } from "../../shared";
import { company } from "../../constants/company.js";

const serviceOptions = [
  "Web Development",
  "Mobile App",
  "UI/UX Design",
  "Full Project",
];

const initialForm = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  const update = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const submitContact = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setStatus("Sending your enquiry...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await readApiResponse(response);

      if (!response.ok || !result.ok) {
        throw new Error(
          result.message || "Unable to send enquiry."
        );
      }

      setStatus(result.message);
      setForm(initialForm);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to send enquiry.";

      setStatus(
        `${message} You can also email ${company.adminEmail}.`
      );
    }
  };

  return (
    <section id="contact" className="section-pad contact-section">
      <div className="contact-form-wrap">
        <div className="section-heading">
          <p className="eyebrow">Get in touch</p>

          <h2>Ready to build something great?</h2>

          <p>
            Tell us about your project and we'll get back
            to you within 24 hours.
          </p>
        </div>

        <form
          className="contact-form"
          onSubmit={submitContact}
        >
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

              {serviceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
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
          >
            Send message ►
          </button>

          {status && (
            <p className="form-status">{status}</p>
          )}
        </form>
      </div>
    </section>
  );
}