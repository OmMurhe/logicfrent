const models = [
  [
    "Discovery Sprint",
    "For new ideas that need clarity before development starts. We shape scope, user flows, priorities and a practical first release plan.",
  ],
  [
    "Dedicated Delivery",
    "For businesses that need a steady technology team for web, mobile, QA, data, security and project coordination.",
  ],
  [
    "Growth Support",
    "For existing products that need improvements, performance fixes, reporting, campaigns, automation and ongoing enhancements.",
  ],
];

export default function DeliveryModels() {
  return (
    <section className="section-pad insight-section">
      <div className="section-heading wide">
        <p className="eyebrow">Engagement models</p>

        <h2>
          Flexible support for every stage of your digital journey.
        </h2>

        <p>
          Start small with a focused plan, or bring Logicbridge
          in as a long-term technology partner for continuous delivery.
        </p>
      </div>

      <div className="insight-grid">
        {models.map(([title, text], index) => (
          <article className="insight-card" key={title}>
            <strong>
              {String(index + 1).padStart(2, "0")}
            </strong>

            <h3>{title}</h3>

            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}