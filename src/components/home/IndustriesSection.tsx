const industries = [
  "Startups",
  "Education",
  "Healthcare",
  "Retail",
  "Finance",
  "Logistics",
  "Professional Services",
  "Enterprise Teams",
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="section-pad industry-band">
      <div className="section-heading">
        <p className="eyebrow">Industries</p>

        <h2>
          Flexible delivery for teams that need dependable systems.
        </h2>
      </div>

      <div className="pill-list">
        {industries.map((industry) => (
          <span key={industry}>{industry}</span>
        ))}
      </div>
    </section>
  );
}