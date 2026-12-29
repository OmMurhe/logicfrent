import type { LucideIcon } from "lucide-react";
import SpotlightCard from "../../components/common/SpotlightCard";

type CardColor =
  | "blue"
  | "green"
  | "amber"
  | "red"
  | "purple"
  | "cyan"
  | "slate";

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color?: CardColor;
  description?: string;
  badge?: string;
}

const colorStyles: Record<
  CardColor,
  { iconBg: string; accent: string; badge: string }
> = {
  blue: {
    iconBg: "bg-blue-50 text-blue-600 ring-blue-100",
    accent: "from-blue-500 to-cyan-400",
    badge: "bg-blue-50 text-blue-700",
  },
  cyan: {
    iconBg: "bg-cyan-50 text-cyan-600 ring-cyan-100",
    accent: "from-cyan-500 to-sky-400",
    badge: "bg-cyan-50 text-cyan-700",
  },
  green: {
    iconBg: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    accent: "from-emerald-500 to-lime-400",
    badge: "bg-emerald-50 text-emerald-700",
  },
  amber: {
    iconBg: "bg-amber-50 text-amber-600 ring-amber-100",
    accent: "from-amber-500 to-yellow-400",
    badge: "bg-amber-50 text-amber-700",
  },
  red: {
    iconBg: "bg-rose-50 text-rose-600 ring-rose-100",
    accent: "from-rose-500 to-orange-400",
    badge: "bg-rose-50 text-rose-700",
  },
  purple: {
    iconBg: "bg-violet-50 text-violet-600 ring-violet-100",
    accent: "from-violet-500 to-indigo-400",
    badge: "bg-violet-50 text-violet-700",
  },
  slate: {
    iconBg: "bg-slate-100 text-slate-600 ring-slate-200",
    accent: "from-slate-500 to-slate-400",
    badge: "bg-slate-100 text-slate-700",
  },
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "blue",
  description,
  badge,
}: StatCardProps) {
  const style = colorStyles[color];

  return (
    <SpotlightCard className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_6px_22px_rgba(7,21,38,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_16px_38px_rgba(7,21,38,0.1)]">
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-85 ${style.accent}`}
      />

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="m-0 text-xs font-bold uppercase tracking-wider text-slate-500">
            {title}
          </p>

          <div className="mt-2.5 flex items-baseline gap-2.5">
            <h3 className="m-0 text-3xl font-extrabold tracking-tight text-[#071d38]">
              {value.toLocaleString("en-IN")}
            </h3>
            {badge && (
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${style.badge}`}
              >
                {badge}
              </span>
            )}
          </div>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 ${style.iconBg}`}
        >
          <Icon size={21} />
        </div>
      </div>

      {description && (
        <p className="mb-0 mt-3.5 text-xs font-medium text-slate-500">
          {description}
        </p>
      )}
    </SpotlightCard>
  );
}
