
import Link from "next/link";

import {
  MapPin,
  CalendarDays,
  ArrowUpRight,
  ArrowRight,
  Construction,
  Lightbulb,
  Droplets,
  Clock3,
  CheckCircle2,
  Wrench,
} from "lucide-react";

const reports = [
  {
    id: "sample-001",
    title: "Damaged Road Surface",
    category: "Roads & Footpaths",
    location: "Sample Location, Nepal",
    date: "Sample Date",
    status: "Under Review",
    icon: Construction,
    imageBg: "bg-orange-50",
    iconColor: "text-orange-600",
    statusColor: "text-amber-700",
    statusBg: "bg-amber-50",
    statusIcon: Clock3,
  },
  {
    id: "sample-002",
    title: "Non-functional Streetlight",
    category: "Streetlights",
    location: "Sample Location, Nepal",
    date: "Sample Date",
    status: "In Progress",
    icon: Lightbulb,
    imageBg: "bg-yellow-50",
    iconColor: "text-yellow-600",
    statusColor: "text-purple-700",
    statusBg: "bg-purple-50",
    statusIcon: Wrench,
  },
  {
    id: "sample-003",
    title: "Damaged Public Water Tap",
    category: "Water Infrastructure",
    location: "Sample Location, Nepal",
    date: "Sample Date",
    status: "Resolved",
    icon: Droplets,
    imageBg: "bg-cyan-50",
    iconColor: "text-cyan-600",
    statusColor: "text-green-700",
    statusBg: "bg-green-50",
    statusIcon: CheckCircle2,
  },
];

export default function RecentReports() {
  return (
    <section
      id="reports"
      className="bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADING */}
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

          <div className="max-w-2xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8E4C7] bg-[#E8F0E9] px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">
              <Construction size={15} />
              Community Reports
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Reports That
              <span className="text-action"> Need Attention</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-text-secondary sm:text-base">
              Explore public infrastructure issues reported by
              citizens and follow their progress towards resolution.
            </p>

          </div>

          <Link
            href="/reports"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-action transition-colors hover:text-primary"
          >
            View All Reports
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </div>

        {/* DEMO DATA NOTICE */}
        <div className="mb-7 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-4">
          <Clock3 size={19} className="mt-0.5 shrink-0 text-amber-700" />

          <div>
            <p className="text-sm font-semibold text-amber-900">
              Illustrative preview
            </p>

            <p className="mt-1 text-xs leading-6 text-amber-800">
              These are sample reports used to demonstrate the interface.
              They are not actual citizen submissions or government records.
            </p>
          </div>
        </div>

        {/* REPORT CARDS */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {reports.map((report) => {
            const Icon = report.icon;
            const StatusIcon = report.statusIcon;

            return (
              <article
                key={report.id}
                className="group overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* IMAGE PLACEHOLDER */}
                <div className={`relative flex h-52 items-center justify-center ${report.imageBg}`}>

                  <Icon
                    size={65}
                    strokeWidth={1.3}
                    className={report.iconColor}
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                    Sample
                  </span>

                  <span className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${report.statusBg} ${report.statusColor}`}>
                    <StatusIcon size={14} />
                    {report.status}
                  </span>

                </div>

                {/* CARD CONTENT */}
                <div className="p-6">

                  {/* CATEGORY */}
                  <span className="text-xs font-semibold uppercase tracking-wider text-action">
                    {report.category}
                  </span>

                  {/* TITLE */}
                  <h3 className="mt-3 text-lg font-bold text-foreground transition-colors group-hover:text-action">
                    {report.title}
                  </h3>

                  {/* LOCATION */}
                  <div className="mt-4 flex items-center gap-2 text-sm text-text-secondary">
                    <MapPin size={16} className="shrink-0 text-text-muted" />
                    {report.location}
                  </div>

                  {/* DATE */}
                  <div className="mt-3 flex items-center gap-2 text-sm text-text-secondary">
                    <CalendarDays size={16} className="shrink-0 text-text-muted" />
                    {report.date}
                  </div>

                  {/* FOOTER */}
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-5">

                    <span className="text-xs font-medium text-text-muted">
                      Sample report
                    </span>

                    <Link
                      href="/reports"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-action transition-colors hover:text-primary"
                    >
                      View Details
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-12 text-center">

          <Link
            href="/reports"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:border-primary hover:bg-surface-muted"
          >
            Explore All Reports
            <ArrowRight size={17} />
          </Link>

        </div>

      </div>
    </section>
  );
}
