
import Link from "next/link";

import {
  Construction,
  Lightbulb,
  Building2,
  Droplets,
  Trees,
  Landmark,
  Waves,
  ShieldAlert,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    title: "Roads & Footpaths",
    description:
      "Report potholes, damaged roads, broken footpaths and unsafe public pathways.",
    icon: Construction,
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "group-hover:border-orange-200",
  },
  {
    title: "Streetlights",
    description:
      "Report broken streetlights, damaged poles and non-functional public lighting.",
    icon: Lightbulb,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "group-hover:border-amber-200",
  },
  {
    title: "Public Buildings",
    description:
      "Identify structural damage and maintenance issues in government buildings.",
    icon: Building2,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "group-hover:border-blue-200",
  },
  {
    title: "Water Infrastructure",
    description:
      "Report damaged public taps, leaking water pipes and broken water facilities.",
    icon: Droplets,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "group-hover:border-cyan-200",
  },
  {
    title: "Public Parks",
    description:
      "Report damaged playground equipment, benches and public recreational spaces.",
    icon: Trees,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "group-hover:border-green-200",
  },
  {
    title: "Public Facilities",
    description:
      "Identify damage to public toilets, bus stops and other community facilities.",
    icon: Landmark,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "group-hover:border-purple-200",
  },
  {
    title: "Drainage Systems",
    description:
      "Report damaged drains, broken covers and blocked public drainage infrastructure.",
    icon: Waves,
    color: "text-teal-600",
    bg: "bg-teal-50",
    border: "group-hover:border-teal-200",
  },
  {
    title: "Other Property Damage",
    description:
      "Report vandalism or damage to other government-owned public property.",
    icon: ShieldAlert,
    color: "text-red-600",
    bg: "bg-red-50",
    border: "group-hover:border-red-200",
  },
];

export default function ReportCategories() {
  return (
    <section
      id="categories"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADING */}
        <div className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

          <div className="max-w-2xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8E4C7] bg-[#E8F0E9] px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">
              <Construction size={15} />
              Report Categories
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What Needs
              <span className="text-action"> Attention?</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-text-secondary sm:text-base">
              From damaged roads to broken public facilities,
              help us identify problems affecting the spaces
              we all depend on.
            </p>

          </div>

          <Link
            href="/report"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-action transition-colors hover:text-primary"
          >
            Report an Issue
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </div>

        {/* CATEGORY GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                href={`/report?category=${encodeURIComponent(category.title)}`}
                key={category.title}
                className={`group flex flex-col rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${category.border}`}
              >

                {/* ICON */}
                <div className="flex items-center justify-between">

                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${category.bg}`}>
                    <Icon
                      size={27}
                      className={category.color}
                      strokeWidth={1.9}
                    />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-text-muted transition-all duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />

                </div>

                {/* CONTENT */}
                <div className="mt-7 flex-1">

                  <h3 className="text-base font-bold text-foreground transition-colors group-hover:text-action">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {category.description}
                  </p>

                </div>

                {/* BOTTOM */}
                <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold text-action">
                  Report in this category
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>

              </Link>
            );
          })}

        </div>

        {/* BOTTOM INFORMATION */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-surface-muted p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">

          <div className="flex items-start gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white">
              <ShieldAlert size={23} className="text-primary" />
            </div>

            <div>
              <h3 className="font-bold text-foreground">
                Can't find the right category?
              </h3>

              <p className="mt-2 text-sm leading-6 text-text-secondary">
                You can submit other types of damage to public property
                using our general reporting option.
              </p>
            </div>

          </div>

          <Link
            href="/report?category=other"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            General Report
            <ArrowRight size={17} />
          </Link>

        </div>

      </div>
    </section>
  );
}
