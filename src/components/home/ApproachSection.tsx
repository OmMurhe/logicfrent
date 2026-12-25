const processSteps = [
  ["01", "Discover", "Clarify goals, users, risks, integrations and success measures."],
  ["02", "Design", "Create the roadmap, architecture, UX direction and delivery plan."],
  ["03", "Build", "Develop, test and review in focused iterations with weekly visibility."],
  ["04", "Improve", "Launch, secure, measure and continue improving the system."],
];

export default function ApproachSection() {
  return (
    <section id="approach" className="section-pad split-section">
      <div>
        <p className="eyebrow">Our approach</p>

        <h2>
          Clear discovery, disciplined delivery, measurable improvement.
        </h2>

        <p>
          Logicbridge focuses on outcomes first: identify the
          business problem, design the right technical path and
          keep delivery transparent from kickoff to launch.
        </p>
      </div>

      <div className="steps">
        {processSteps.map(([number, title, body]) => (
          <article key={number}>
            <strong>{number}</strong>

            <span>
              <b>{title}</b>
              {body}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}