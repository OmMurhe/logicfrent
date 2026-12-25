const metrics = [
  ["10+", "Satisfied People"],
  ["20+", "Expert Member"],
  ["10+", "Successful Projects"],
  ["2+", "Award Winning"],
];

export default function ProofBand() {
  return (
    <section className="proof-band dark-metrics">
      <div className="metrics-grid">
        {metrics.map(([value, label]) => (
          <div className="metric-card" key={label}>
            <strong
              className="count-number"
              data-count={value.replace("+", "")}
            >
              0+
            </strong>

            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}