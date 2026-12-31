import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone, Star } from "lucide-react";

import Container from "@/components/layout/Container";
import { BUSINESS } from "@/config/business";

export type TownPage = {
  town: string;
  heading: string;
  intro: string;
  localNote: string;
  services: string[];
  photos: { src: string; alt: string }[];
};

export default function TownLanding({ page }: { page: TownPage }) {
  return (
    <main className="overflow-hidden">
      <section className="px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 lg:px-8">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#101210] px-7 py-14 text-white shadow-[0_30px_90px_rgba(0,0,0,0.22)] sm:px-12 sm:py-20 lg:px-16">
            <div aria-hidden="true" className="absolute -right-24 -top-24 size-96 rounded-full bg-[#84bd00]/20 blur-3xl" />
            <div className="relative max-w-4xl">
              <p className="rf-eyebrow text-[#84bd00]">Handyman in {page.town}, IN</p>
              <h1 className="mt-6 text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-6xl">{page.heading}</h1>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-white/70 sm:text-xl sm:leading-9">{page.intro}</p>
              <p className="mt-5 flex flex-wrap items-center gap-2 font-bold text-white/85">
                <Star aria-hidden="true" className="size-5 fill-[#84bd00] text-[#84bd00]" />
                5.0 stars, 18 Google reviews. Fully insured. Mon-Fri 8am-5pm, weekends by appointment.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/contact#estimate-form" className="rf-button-primary sm:w-auto">
                  Request an Estimate <ArrowRight aria-hidden="true" className="size-5" />
                </Link>
                <a href={BUSINESS.phone.tel} className="rf-button-secondary sm:w-auto">
                  <Phone aria-hidden="true" className="size-5" /> Call {BUSINESS.phone.display}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="rf-section pt-0">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="rf-eyebrow">What we fix in {page.town}</p>
              <h2 className="rf-heading mt-5">Send pictures, get a price.</h2>
              <p className="mt-6 text-lg leading-8 text-neutral-600">{page.localNote}</p>
              <p className="mt-4 text-lg leading-8 text-neutral-600">
                I&apos;m Michael Smith, owner-operator. Text a few pictures of what you need done to {BUSINESS.phone.display} and I&apos;ll take a look and get back to you.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {page.services.map((service) => (
                  <li key={service} className="flex items-start gap-3 font-bold text-neutral-800">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#84bd00] text-black">
                      <Check aria-hidden="true" className="size-4" strokeWidth={3} />
                    </span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {page.photos.map((photo) => (
                <div key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#101210]">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-12 text-center font-bold text-neutral-600">
            Also serving Mishawaka, South Bend, Granger, Elkhart, La Porte, and surrounding Michiana communities.{" "}
            <Link href="/work" className="text-[#679500] underline">See 107 real project photos</Link>
          </p>
        </Container>
      </section>
    </main>
  );
}
