
import Link from "next/link";

import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
  ShieldCheck,
  Heart,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Categories", href: "#categories" },
  { label: "Recent Reports", href: "#reports" },
];

const platformLinks = [
  { label: "Report an Issue", href: "/report" },
  { label: "Explore Reports", href: "/reports" },
  { label: "Login", href: "/login" },
  { label: "Create Account", href: "/register" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: FaFacebookF,
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: FaInstagram,
  },
  {
    name: "X",
    href: "https://x.com",
    icon: FaXTwitter,
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: FaYoutube,
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0D2F26] text-white">

      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20 lg:px-10">

        {/* MAIN FOOTER */}
        <div className="grid gap-12 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* BRAND */}
          <div className="lg:col-span-1">

            <Link href="/" className="inline-flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B8E4C7]">
                <ShieldCheck
                  size={25}
                  className="text-[#123D32]"
                />
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-tight">
                  Civic
                </h2>

                <p className="text-[11px] font-medium tracking-wide text-white/55">
                  PUBLIC REPORTING PLATFORM
                </p>
              </div>

            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/65">
              A platform that helps citizens report damage
              to public property and follow the progress
              toward better-maintained communities.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-7 flex items-center gap-3">

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/75 transition-all hover:border-[#B8E4C7] hover:bg-[#B8E4C7] hover:text-[#123D32]"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}

            </div>

          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-sm font-bold tracking-wide text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">

              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-[#B8E4C7]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          {/* PLATFORM */}
          <div>
            <h3 className="text-sm font-bold tracking-wide text-white">
              Platform
            </h3>

            <ul className="mt-6 space-y-4">

              {platformLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-[#B8E4C7]"
                  >
                    {link.label}

                    {link.label === "Report an Issue" && (
                      <ArrowUpRight size={13} />
                    )}
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-sm font-bold tracking-wide text-white">
              Get in Touch
            </h3>

            <p className="mt-6 text-sm leading-7 text-white/60">
              Have questions or suggestions?
              We'd love to hear from you.
            </p>

            <div className="mt-5 space-y-5">

              <div className="flex items-start gap-3">
                <Mail
                  size={17}
                  className="mt-1 shrink-0 text-[#B8E4C7]"
                />

                <span className="text-sm text-white/70">
                  support@example.com
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-1 shrink-0 text-[#B8E4C7]"
                />

                <span className="text-sm text-white/70">
                  Nepal
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Civic. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">

            <Link
              href="/privacy"
              className="text-xs text-white/50 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-white/50 transition-colors hover:text-white"
            >
              Terms of Service
            </Link>

          </div>

          <p className="flex items-center gap-1.5 text-xs text-white/50">
            Made with
            <Heart size={12} className="fill-[#B8E4C7] text-[#B8E4C7]" />
            in Nepal
          </p>

        </div>

      </div>

    </footer>
  );
}
