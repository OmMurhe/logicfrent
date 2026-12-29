import { Award, CheckCircle, Smile, Users } from "lucide-react";
import SpotlightCard from "../common/SpotlightCard";

const metrics = [
  { value: "10", label: "Satisfied Clients & Teams", icon: Smile },
  { value: "20", label: "Expert Team Members", icon: Users },
  { value: "10", label: "Successful Projects", icon: CheckCircle },
  { value: "2", label: "Award Recognitions", icon: Award },
];

export default function ProofBand() {
  return (
    <section className="relative overflow-hidden bg-[#061426] py-14 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#06b6d4]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#9ee034]/40 to-transparent"
      />

      <div className="section-shell">
        <div
          data-reveal
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {metrics.map(({ value, label, icon: Icon }) => (
            <SpotlightCard
              key={label}
              variant="dark"
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#9ee034]/40"
            >
              <span className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#9ee034] transition-transform duration-300 group-hover:scale-110">
                <Icon size={20} />
              </span>
              <strong
                className="count-number block text-4xl font-extrabold leading-none text-gradient-brand sm:text-5xl"
                data-count={value}
              >
                0+
              </strong>
              <span className="mt-2.5 block text-sm font-semibold text-slate-300">
                {label}
              </span>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
