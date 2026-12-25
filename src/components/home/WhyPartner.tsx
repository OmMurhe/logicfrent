const points = [
  [
    "Business-first planning",
    "We convert your requirement into clear scope, timelines and priorities before development starts.",
  ],
  [
    "Quality at every step",
    "Every project includes practical QA, review cycles and launch checks so delivery stays dependable.",
  ],
  [
    "Long-term support",
    "After launch, we can help with improvements, maintenance, reporting, campaigns and security updates.",
  ],
  [
    "Local communication",
    "A responsive India-based team that keeps updates simple, direct and easy to act on.",
  ],
];

export default function WhyPartner() {
  return (
    <section className="section-pad partner-section">
      <div className="section-heading wide">
        <p className="eyebrow">
          Why partner with Logicbridge
        </p>

        <h2>
          Professional delivery support for businesses
          that want reliable digital growth.
        </h2>

        <p>
          Inspired by strong Indian IT service websites,
          this section focuses on trust, delivery quality,
          communication and support instead of only naming
          technologies.
        </p>
      </div>

      <div className="partner-grid">
        {points.map(([title, text]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}