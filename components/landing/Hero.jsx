
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  Camera,
  CheckCircle2,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-28">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          {/* SMALL LABEL */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#B8E4C7] bg-[#E8F0E9] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-action" />

            <span className="text-xs font-semibold tracking-wide text-primary sm:text-sm">
              A platform for responsible citizens
            </span>
          </div>

          {/* HEADING */}
          <h1 className="max-w-xl text-4xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            See Damage?
            <span className="mt-2 block text-action">
              Report It.
            </span>
            <span className="mt-2 block">
              Make a Difference.
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-7 max-w-lg text-base leading-8 text-text-secondary sm:text-lg">
            Broken roads, damaged streetlights, public property
            vandalism or neglected infrastructure. Help your
            community by reporting problems that need attention.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <Link
              href="/report"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-action px-7 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-primary-hover hover:shadow-lg"
            >
              <Camera size={19} />
              Report an Issue
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="#reports"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-7 py-4 text-sm font-semibold text-primary transition-all duration-200 hover:border-primary hover:bg-surface-muted"
            >
              Explore Reports
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* TRUST INDICATORS */}
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-border pt-7">

            <div className="flex items-center gap-2">
              <ShieldCheck size={19} className="text-action" />
              <span className="text-xs font-medium text-text-secondary sm:text-sm">
                Citizen-powered
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin size={19} className="text-action" />
              <span className="text-xs font-medium text-text-secondary sm:text-sm">
                Location-based
              </span>
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={19} className="text-action" />
              <span className="text-xs font-medium text-text-secondary sm:text-sm">
                Trackable reports
              </span>
            </div>

          </div>

        </div>

        {/* RIGHT VISUAL */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">

          {/* BACKGROUND DECORATION */}
          <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-accent/40 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-[#DCEBDD] blur-3xl" />

          {/* MAIN IMAGE */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-xl">

            <img
              src="/images/public.jpg"
              alt="Public infrastructure in a community"
              className="h-[360px] w-full object-cover sm:h-[460px] lg:h-[520px]"
            />

            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#123D32]/80 via-transparent to-transparent" />

            {/* IMAGE TEXT */}
            <div className="absolute bottom-0 left-0 p-6 sm:p-8">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 backdrop-blur-md">
                <MapPin size={14} className="text-white" />
                <span className="text-xs font-medium text-white">
                  Your Community Matters
                </span>
              </div>

              <h2 className="max-w-sm text-2xl font-bold leading-snug text-white sm:text-3xl">
                Better public spaces start with us.
              </h2>

            </div>
          </div>

          {/* FLOATING REPORT CARD */}
          <div className="absolute -bottom-7 -left-3 w-[235px] rounded-2xl border border-border bg-white p-4 shadow-xl sm:-left-8 sm:w-[270px] sm:p-5">

            <div className="flex items-center justify-between">

              <span className="text-xs font-semibold text-text-secondary">
                Report activity
              </span>

              <span className="rounded-full bg-[#E8F0E9] px-2 py-1 text-[10px] font-bold text-action">
                Example
              </span>

            </div>

            <div className="mt-4 flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4DE]">
                <Camera size={19} className="text-warning" />
              </div>

              <div>
                <p className="text-sm font-bold text-foreground">
                  Damaged Road
                </p>
                <p className="mt-1 text-xs text-text-muted">
                  Public Infrastructure
                </p>
              </div>

            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">

              <span className="text-xs text-text-secondary">
                Report status
              </span>

              <span className="flex items-center gap-1.5 text-xs font-semibold text-status-review">
                <span className="h-2 w-2 rounded-full bg-status-review" />
                Under Review
              </span>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
