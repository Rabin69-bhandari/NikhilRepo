
import Link from "next/link";

import {
  ArrowRight,
  Camera,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-[#E8F0E9] px-5 py-20 sm:px-8 sm:py-24">

      <div className="mx-auto max-w-7xl">

        <div className="relative overflow-hidden rounded-[28px] bg-primary px-6 py-16 text-center shadow-xl sm:px-12 sm:py-20 lg:px-20">

          {/* DECORATIVE BACKGROUND ELEMENTS */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-[#B8E4C7]/10 blur-3xl" />

          {/* CONTENT */}
          <div className="relative mx-auto max-w-3xl">

            {/* LABEL */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">

              <ShieldCheck
                size={16}
                className="text-[#B8E4C7]"
              />

              <span className="text-xs font-semibold uppercase tracking-wider text-[#B8E4C7]">
                Your Community Needs You
              </span>

            </div>

            {/* HEADING */}
            <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">

              See Something Damaged?

              <span className="mt-2 block text-[#B8E4C7]">
                Don't Ignore It. Report It.
              </span>

            </h2>

            {/* DESCRIPTION */}
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">

              A damaged road, broken streetlight or neglected
              public facility deserves attention.

              <span className="mt-2 block">
                Take a moment to report it. Your contribution
                can help make public spaces better for everyone.
              </span>

            </p>

            {/* ACTION BUTTONS */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

              <Link
                href="/report"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#B8E4C7] px-7 py-4 text-sm font-bold text-primary transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-lg sm:w-auto"
              >
                Report an Issue

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/reports"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/15 sm:w-auto"
              >
                Explore Reports

                <ArrowUpRight size={17} />

              </Link>

            </div>

            {/* TRUST INDICATORS */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-white/15 pt-8">

              <div className="flex items-center gap-2 text-sm text-white/75">
                <Camera size={17} className="text-[#B8E4C7]" />
                Photo Evidence
              </div>

              <div className="flex items-center gap-2 text-sm text-white/75">
                <MapPin size={17} className="text-[#B8E4C7]" />
                Location Details
              </div>

              <div className="flex items-center gap-2 text-sm text-white/75">
                <ShieldCheck size={17} className="text-[#B8E4C7]" />
                Track Report Status
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
