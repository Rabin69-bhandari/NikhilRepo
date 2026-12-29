
import Link from "next/link";

import {
  Users,
  Eye,
  ShieldCheck,
  HeartHandshake,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Stronger Communities",
    description:
      "When citizens participate, communities become more aware of the problems affecting their shared spaces.",
  },
  {
    icon: Eye,
    title: "Greater Transparency",
    description:
      "Publicly visible reports and status updates help citizens understand how reported issues are being handled.",
  },
  {
    icon: ShieldCheck,
    title: "Public Accountability",
    description:
      "Documenting damage creates a record that can help responsible authorities prioritize necessary action.",
  },
];

export default function CommunityImpact() {
  return (
    <section className="overflow-hidden bg-primary py-20 sm:py-24">

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}
          <div>

            {/* LABEL */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
              <HeartHandshake size={16} className="text-[#B8E4C7]" />

              <span className="text-xs font-bold uppercase tracking-wider text-[#B8E4C7]">
                Together for Better Communities
              </span>
            </div>

            {/* HEADING */}
            <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Public Property
              <span className="block text-[#B8E4C7]">
                Belongs to All of Us.
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p className="mt-6 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
              Roads, parks, streetlights and public facilities
              are part of our everyday lives. Protecting them
              is a shared responsibility.

              <span className="mt-3 block">
                By reporting damage and following its progress,
                every citizen can contribute to a safer,
                cleaner and better-maintained community.
              </span>
            </p>

            {/* BENEFITS */}
            <div className="mt-10 space-y-7">

              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="flex items-start gap-4"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                      <Icon
                        size={22}
                        className="text-[#B8E4C7]"
                      />
                    </div>

                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {benefit.title}
                      </h3>

                      <p className="mt-2 max-w-md text-sm leading-7 text-white/65">
                        {benefit.description}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>

            {/* CTA */}
            <div className="mt-10">

              <Link
                href="/report"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#B8E4C7] px-7 py-4 text-sm font-bold text-primary transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
              >
                Be Part of the Change

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

            </div>

          </div>

          {/* RIGHT VISUAL */}
          <div className="relative">

            {/* DECORATIVE SHAPE */}
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#B8E4C7]/10 blur-3xl" />

            {/* IMAGE */}
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10">

              <img
                src="/images/green.jpg"
                alt="Community members and public infrastructure"
                className="h-[400px] w-full object-cover sm:h-[520px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#123D32]/90 via-transparent to-transparent" />

              {/* IMAGE MESSAGE */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#B8E4C7]">
                  <HeartHandshake
                    size={25}
                    className="text-primary"
                  />
                </div>

                <h3 className="max-w-sm text-2xl font-bold leading-snug text-white sm:text-3xl">
                  Small actions can create lasting change.
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-6 text-white/75">
                  Every responsible report is an opportunity
                  to improve the spaces we share.
                </p>

              </div>

            </div>

            {/* FLOATING TRUST CARD */}
            <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-2xl border border-border bg-white p-4 shadow-xl sm:-left-7 sm:p-5">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F0E9]">
                <CheckCircle2
                  size={23}
                  className="text-action"
                />
              </div>

              <div>
                <p className="text-sm font-bold text-foreground">
                  Every Voice Matters
                </p>

                <p className="mt-1 text-xs text-text-secondary">
                  Be an active citizen.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
