import {
  Headphones,
  MessageSquareCheck,
  ShieldCheck,
  Target,
} from "lucide-react";
import SpotlightCard from "../common/SpotlightCard";

const points = [
  {
    icon: Target,
    title: "Business-first planning",
    text: "We convert your requirement into clear scope, realistic timelines and priorities before development starts.",
  },
  {
    icon: ShieldCheck,
    title: "Quality at every step",
    text: "Every project includes practical QA, code review cycles and launch checks so delivery stays dependable.",
  },
  {
    icon: Headphones,
    title: "Long-term support",
    text: "After launch, we stay alongside your team for improvements, maintenance, reporting, campaigns and security updates.",
  },
  {
    icon: MessageSquareCheck,
    title: "Direct communication",
    text: "A responsive India-based team that keeps updates simple, honest and easy for stakeholders to act on.",
  },
];

export default function WhyPartner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#071d38] via-[#092444] to-[#041020] py-20 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-[#1656d9]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#9ee034]/12 blur-[110px]"
      />

      <div className="section-shell relative">
        <div data-reveal className="mb-12 max-w-3xl">
          <span className="eyebrow-pill eyebrow-pill-dark mb-4">
            Why partner with Logicbridge
          </span>

          <h2 className="mb-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Reliable delivery built on trust, clarity and accountability.
          </h2>

          <p className="m-0 text-base leading-7 text-slate-300 sm:text-lg">
            Technology only delivers value when communication, quality checks
            and post-launch ownership work together seamlessly.
          </p>
        </div>

        <div
          data-reveal
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {points.map(({ icon: Icon, title, text }) => (
            <SpotlightCard
              key={title}
              variant="dark"
              className="group rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#9ee034]/45 hover:bg-white/[0.09]"
            >
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#06b6d4]/25 to-[#9ee034]/20 text-[#9ee034] ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-110">
                <Icon size={22} />
              </span>
              <h3 className="mb-2.5 text-lg font-extrabold text-white">
                {title}
              </h3>
              <p className="m-0 text-sm leading-6 text-slate-300">{text}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
