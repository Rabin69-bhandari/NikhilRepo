
import {
  FileText,
  CheckCircle2,
  Wrench,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

const statistics = [
  {
    title: "Total Reports",
    value: "—",
    description: "Reports submitted by citizens",
    icon: FileText,
    iconColor: "text-info",
    iconBg: "bg-blue-50",
    borderColor: "border-l-blue-500",
  },
  {
    title: "Resolved Issues",
    value: "—",
    description: "Public issues successfully resolved",
    icon: CheckCircle2,
    iconColor: "text-success",
    iconBg: "bg-green-50",
    borderColor: "border-l-green-600",
  },
  {
    title: "In Progress",
    value: "—",
    description: "Issues currently being addressed",
    icon: Wrench,
    iconColor: "text-status-progress",
    iconBg: "bg-purple-50",
    borderColor: "border-l-purple-500",
  },
  {
    title: "Under Review",
    value: "—",
    description: "Reports awaiting verification",
    icon: Clock3,
    iconColor: "text-warning",
    iconBg: "bg-amber-50",
    borderColor: "border-l-amber-500",
  },
];

export default function ImpactStats() {
  return (
    <section className="relative z-10 bg-white py-16 sm:py-20">

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* SECTION INTRO */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <span className="text-xs font-bold uppercase tracking-[2px] text-action">
              Platform Overview
            </span>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Every Report Makes an Impact
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-text-secondary sm:text-base">
              See how citizen participation helps identify,
              track and resolve issues affecting public spaces.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-text-muted">
            <span className="h-2 w-2 rounded-full bg-action" />
            Platform statistics
          </div>

        </div>

        {/* STATISTICS GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className={`group rounded-2xl border border-border border-l-4 ${stat.borderColor} bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >

                {/* ICON AND INDICATOR */}
                <div className="flex items-center justify-between">

                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBg}`}>
                    <Icon size={23} className={stat.iconColor} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-text-muted transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </div>

                {/* VALUE */}
                <div className="mt-6">

                  <h3 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {stat.value}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {stat.title}
                  </p>

                  <p className="mt-2 text-xs leading-6 text-text-muted">
                    {stat.description}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

        {/* BOTTOM NOTE */}
        <div className="mt-7 flex items-start gap-2 rounded-xl border border-border bg-surface-muted/60 px-4 py-3">
          <Clock3 size={16} className="mt-0.5 shrink-0 text-text-secondary" />

          <p className="text-xs leading-6 text-text-secondary">
            Statistics will reflect verified platform records.
            Figures are updated as reports change status.
          </p>
        </div>

      </div>
    </section>
  );
}
