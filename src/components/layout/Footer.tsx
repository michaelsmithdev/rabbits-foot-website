import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";

import Container from "@/components/layout/Container";
import { BUSINESS } from "@/config/business";

const townLinks = [
  { label: "Handyman in South Bend", href: "/handyman-south-bend" },
  { label: "Handyman in Granger", href: "/handyman-granger" },
  { label: "Handyman in Elkhart", href: "/handyman-elkhart" },
  { label: "Handyman in La Porte", href: "/handyman-la-porte" },
  { label: "Drywall Repair", href: "/drywall-repair" },
];

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  {
    label: "Drywall Repair",
    href: "/services#drywall-repair",
  },
  {
    label: "TV Mounting",
    href: "/services#tv-mounting",
  },
  {
    label: "Ceiling Fan Installation",
    href: "/services#ceiling-fan-installation",
  },
  {
    label: "Furniture Assembly",
    href: "/services#furniture-assembly",
  },
  {
    label: "Door Repairs",
    href: "/services#door-repairs-and-hardware",
  },
  {
    label: "Painting & Touch-Ups",
    href: "/services#painting-and-touch-ups",
  },
  {
    label: "General Handyman Repairs",
    href: "/services#general-handyman-repairs",
  },
];

export default function Footer() {
  return (
    <footer className="mt-8 border-t-4 border-[#84bd00] bg-[#101210] text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.65fr_0.9fr] lg:gap-16">
          <div>
            <Link
              href="/"
              aria-label="Rabbit's Foot Handyman Services homepage"
              className="inline-flex items-center gap-4"
            >
              <span className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#84bd00] bg-white">
                <Image
                  src="/logo.png"
                  alt=""
                  width={64}
                  height={64}
                  className="size-full object-contain p-1"
                />
              </span>

              <span>
                <span className="block text-2xl font-black uppercase tracking-[-0.035em]">
                  Rabbit&apos;s Foot
                </span>

                <span className="mt-1 block text-xs font-black uppercase tracking-[0.22em] text-[#84bd00]">
                  Handyman Services
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-md leading-7 text-white/65">
              Dependable handyman services throughout Mishawaka, South Bend,
              Granger, Elkhart, La Porte, and surrounding Michiana communities.
            </p>

            <div className="mt-8 grid gap-4">
              <div className="flex items-center gap-3 font-black text-white/90">
                <ShieldCheck
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#84bd00]"
                />
                {BUSINESS.insuredLabel}
              </div>

              <a
                href={BUSINESS.phone.tel}
                className="flex items-center gap-3 font-bold text-white/80 transition-colors hover:text-[#84bd00] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#84bd00]/30"
              >
                <Phone
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#84bd00]"
                />
                {BUSINESS.phone.display}
              </a>

              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-3 break-all font-bold text-white/80 transition-colors hover:text-[#84bd00] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#84bd00]/30"
              >
                <Mail
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#84bd00]"
                />
                {BUSINESS.email}
              </a>

              <a
                href={BUSINESS.googleReviewUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 font-bold text-white/80 transition-colors hover:text-[#84bd00] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#84bd00]/30"
              >
                <Star
                  aria-hidden="true"
                  className="size-5 shrink-0 fill-[#84bd00] text-[#84bd00]"
                />
                Review us on Google
              </a>

              <p className="font-bold text-white/80">
                Mon-Fri 8am-5pm, weekends by appointment
              </p>

              <nav aria-label="Rabbit's Foot profiles" className="flex flex-wrap gap-x-5 gap-y-2 font-bold">
                <a href={BUSINESS.socials.facebook} target="_blank" rel="noreferrer" className="text-white/80 transition-colors hover:text-[#84bd00]">Facebook</a>
                <a href={BUSINESS.socials.yelp} target="_blank" rel="noreferrer" className="text-white/80 transition-colors hover:text-[#84bd00]">Yelp</a>
                <a href={BUSINESS.socials.nextdoor} target="_blank" rel="noreferrer" className="text-white/80 transition-colors hover:text-[#84bd00]">Nextdoor</a>
                <a href={BUSINESS.googleReviewUrl} target="_blank" rel="noreferrer" className="text-white/80 transition-colors hover:text-[#84bd00]">Google reviews</a>
              </nav>

              <div className="flex max-w-md items-start gap-3 text-white/60">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-[#84bd00]"
                />

                <span className="leading-7">
                  Serving Mishawaka, South Bend, Granger, Elkhart, La Porte, and nearby
                  communities.
                </span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.24em] text-[#84bd00]">
              Navigation
            </h2>

            <nav aria-label="Footer navigation" className="mt-6 grid gap-4">
              {navigationLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="w-fit font-bold text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#84bd00]/30"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.24em] text-[#84bd00]">
              Popular Services
            </h2>

            <nav aria-label="Popular services" className="mt-6 grid gap-4">
              {serviceLinks.map((service) => (
                <Link
                  key={service.label}
                  href={service.href}
                  className="w-fit font-bold text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#84bd00]/30"
                >
                  {service.label}
                </Link>
              ))}
            </nav>

            <h2 className="mt-10 text-sm font-black uppercase tracking-[0.24em] text-[#84bd00]">
              Service Areas
            </h2>
            <nav aria-label="Service areas" className="mt-6 grid gap-4">
              {townLinks.map((link) => (
                <Link key={link.href} href={link.href} className="w-fit font-bold text-white/65 transition-colors hover:text-white">
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/contact#estimate-form"
              className="rf-button-primary mt-8 sm:w-auto"
            >
              Request an Estimate
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Rabbit&apos;s Foot Handyman Services.
            All rights reserved.
          </p>

          <p className="font-bold text-white/55">{BUSINESS.motto.full}</p>
        </div>
      </Container>
    </footer>
  );
}
