import { useState } from "react";
import type { FormEvent } from "react";
import { readApiResponse } from "../shared";
import { company } from "../constants/company";

export default function CareersPage() {
  const [form, setForm] = useState({ role: "", candidate: "" });
  const [resume, setResume] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitResume = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    const formElement = event.currentTarget;
    setStatus("Sending resume to HR...");
    try {
      const payload = new FormData();
      payload.append("role", form.role);
      payload.append("candidate", form.candidate);
      if (resume) payload.append("resume", resume);
      const response = await fetch("/api/careers", {
        method: "POST",
        body: payload,
      });
      const result = await readApiResponse(response);
      if (!response.ok || !result.ok)
        throw new Error(result.message || "Unable to send resume.");
      setStatus(result.message);
      setForm({ role: "", candidate: "" });
      setResume(null);
      formElement.reset();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to send resume.";

      setStatus(`${message} You can also email ${company.hrEmail}.`);
    } finally {
      setIsSubmitting(false);
    }
  };
  const jobs = [
    [
      "Application Developer",
      "Web, mobile, API and enterprise application development.",
    ],
    [
      "QA Engineer",
      "Manual testing, automation, test cases and release quality.",
    ],
    [
      "Big Data Analyst",
      "Data processing, reporting, dashboards and analytics support.",
    ],
    [
      "Cyber Security Associate",
      "Security monitoring, vulnerability checks and compliance support.",
    ],
    [
      "Digital Marketing Executive",
      "SEO, campaigns, content, social media and lead generation.",
    ],
    [
      "Project Coordinator",
      "Planning, task tracking, client communication and delivery reporting.",
    ],
  ];
  const culture = [
    [
      "Learning mindset",
      "We value people who ask good questions, learn quickly and improve with every project.",
    ],
    [
      "Client communication",
      "Clear updates, ownership and honest coordination are part of how our team works.",
    ],
    [
      "Real project exposure",
      "Team members contribute to web apps, mobile apps, QA, analytics, security and marketing work.",
    ],
  ];
  const hiringSteps = [
    [
      "01",
      "Apply",
      "Send your resume with role, location, experience and notice period.",
    ],
    ["02", "Screening", "HR reviews your profile and checks basic role fit."],
    [
      "03",
      "Discussion",
      "Short technical or functional discussion based on the role.",
    ],
    [
      "04",
      "Selection",
      "Final discussion, offer details and joining coordination.",
    ],
  ];
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Careers at Logicbridge</p>
        <h1>
          Join a team building software, data and digital solutions with real
          business impact.
        </h1>
        <p>
          We are looking for people who enjoy solving practical problems,
          communicating clearly and learning fast.
        </p>
      </section>
      <section className="section-pad openings">
        <div className="section-heading wide">
          <p className="eyebrow">Open focus areas</p>
          <h2>Send your profile for current and upcoming roles.</h2>
        </div>
        <div className="job-grid">
          {jobs.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad detail-band">
        <div className="section-heading wide">
          <p className="eyebrow">Life at Logicbridge</p>
          <h2>Grow with a team focused on practical technology delivery.</h2>
          <p>
            We are building a workplace where people can learn, take
            responsibility and contribute to meaningful digital products for
            real businesses.
          </p>
        </div>
        <div className="info-card-grid">
          {culture.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad service-process">
        <div className="section-heading wide">
          <p className="eyebrow">Hiring process</p>
          <h2>Simple, clear and respectful hiring steps.</h2>
        </div>
        <div className="process-grid">
          {hiringSteps.map(([number, title, text]) => (
            <article key={title}>
              <strong>{number}</strong>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad apply-panel">
        <div>
          <p className="eyebrow">Apply now</p>
          <h2>Share your resume with HR.</h2>
          <p>
            Mention the role you are interested in, your current location,
            experience and notice period. Upload your resume below, then send
            your application to HR.
          </p>
        </div>
        <form className="resume-form" onSubmit={submitResume}>
          <input
            name="role"
            type="text"
            placeholder="Role interested in"
            value={form.role}
            onChange={(event) => setForm({ ...form, role: event.target.value })}
            required
          />
          <input
            name="candidate"
            type="text"
            placeholder="Your name"
            value={form.candidate}
            onChange={(event) =>
              setForm({ ...form, candidate: event.target.value })
            }
            required
          />
          <input
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(event) => setResume(event.target.files?.[0] || null)}
            required
          />
          <button
            className="button primary send-resume-button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Send Resume"}
          </button>
          <small>
            Resume will be sent directly to {company.hrEmail} when backend SMTP
            is configured.
          </small>
          {status && <p className="form-status">{status}</p>}
        </form>
      </section>
    </>
  );
}
