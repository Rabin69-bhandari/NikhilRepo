
import Link from "next/link";

import {
  Camera,
  ClipboardCheck,
  CheckCircle2,
  ArrowRight,
  MapPin,
  FileText,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Report an Issue",
    description:
      "Notice damaged public property? Take a photograph, describe the problem and submit its location through our platform.",
    icon: Camera,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    features: [
      "Upload damage photographs",
      "Add location details",
      "Describe the issue",
    ],
  },
  {
    number: "02",
    title: "Authority Review",
    description:
      "Your submitted report is reviewed by the responsible team to verify the damage and determine the necessary action.",
    icon: ClipboardCheck,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    features: [
      "Report verification",
      "Issue categorization",
      "Authority assignment",
    ],
  },
  {
    number: "03",
    title: "Track Resolution",
    description:
      "Follow the progress of your report and see when the responsible authority updates the issue as resolved.",
    icon: CheckCircle2,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    features: [
      "Track report status",
      "View progress updates",
      "See resolution evidence",
    ],
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADING */}
        <div className="mx-auto mb-16 max-w-2xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#B8E4C7] bg-[#E8F0E9] px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">
            <ShieldCheck size={15} />
            Simple & Transparent
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            From Reporting to
            <span className="block text-action">
              Resolution
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-text-secondary sm:text-base">
            Making public spaces better doesn't have to be
            complicated. Report an issue, let the responsible
            authorities review it, and follow its progress.
          </p>

        </div>

        {/* STEPS GRID */}
        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

          {/* CONNECTING LINE */}
          <div className="absolute left-[50%] top-14 hidden h-0.5 w-[65%] -translate-x-1/2 bg-border lg:block" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative z-10 rounded-2xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8E4C7] hover:shadow-xl sm:p-8"
              >

                {/* NUMBER AND ICON */}
                <div className="flex items-center justify-between">

                  <span className="text-sm font-bold tracking-widest text-text-muted">
                    STEP {step.number}
                  </span>

                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${step.iconBg}`}>
                    <Icon size={27} className={step.iconColor} />
                  </div>

                </div>

                {/* CONTENT */}
                <div className="mt-7">

                  <h3 className="text-xl font-bold text-foreground">
                    {step.title}
                  </h3>

                  <p className="mt-4 min-h-[100px] text-sm leading-7 text-text-secondary">
                    {step.description}
                  </p>

                </div>

                {/* FEATURES */}
                <div className="mt-6 space-y-4 border-t border-border pt-6">

                  {step.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-action"
                      />

                      <span className="text-sm font-medium text-text-secondary">
                        {feature}
                      </span>
                    </div>
                  ))}

                </div>

                {/* BOTTOM INDICATOR */}
                <div className="mt-8 flex items-center justify-between">

                  <div className="h-1.5 w-12 rounded-full bg-action" />

                  <span className="text-xs font-bold text-text-muted">
                    {step.number} / 03
                  </span>

                </div>

              </div>
            );
          })}

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">

          <p className="text-sm text-text-secondary">
            Found something that needs attention?
          </p>

          <Link
            href="/report"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-hover"
          >
            Submit a Report
            <ArrowRight size={17} />
          </Link>

        </div>

      </div>
    </section>
  );
}
