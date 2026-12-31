import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Camera,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";

import Container from "@/components/layout/Container";
import WorkGallery from "@/components/work/WorkGallery";
import { BUSINESS } from "@/config/business";

export const metadata: Metadata = {
  title: "Our Work | Rabbit's Foot Handyman Services",
  description:
    "See 106 real Rabbit's Foot Handyman Services project photos in Michiana, including tub replacement, drywall repair, painting, doors, siding, and commercial restroom renovation before and after work.",
};

const galleryFacts = [
  { value: "106", label: "Real project photos" },
  { value: "30", label: "Project albums" },
  { value: "1", label: "Video walkthrough" },
];

export default function WorkPage() {
  return (
    <main className="overflow-hidden">
      <section className="relative px-4 pb-20 pt-32 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8">
        <Container>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-[#101210] px-7 py-14 text-white shadow-[0_35px_110px_rgba(16,18,16,0.28)] sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            <div
              aria-hidden="true"
              className="absolute -right-28 -top-28 size-[28rem] rounded-full bg-[#84bd00]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-36 -left-28 size-96 rounded-full bg-[#84bd00]/10 blur-3xl"
            />

            <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#9adc08]/30 bg-[#9adc08]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-[#9adc08] sm:text-sm">
                  <ShieldCheck aria-hidden="true" className="size-4" />
                  {BUSINESS.insuredLabel}
                </div>
                <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.94] tracking-[-0.055em] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                  {BUSINESS.motto.lead}
                  <span className="mt-2 block text-[#84bd00]">
                    {BUSINESS.motto.accent}
                  </span>
                </h1>
                <p className="mt-8 max-w-3xl text-lg leading-8 text-white/70 sm:text-xl sm:leading-9">
                  Browse genuine project photos from Rabbit&apos;s Foot Handyman
                  Services. Every image below comes from real repair and
                  installation work.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a href="#project-gallery" className="rf-button-primary sm:w-auto">
                    Explore the gallery
                    <ArrowDown aria-hidden="true" className="size-5" />
                  </a>
                  <Link
                    href="/contact#estimate-form"
                    className="rf-button-secondary sm:w-auto"
                  >
                    Request an Estimate
                    <ArrowRight aria-hidden="true" className="size-5" />
                  </Link>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-1">
                {galleryFacts.map((fact, index) => (
                  <div
                    key={fact.label}
                    className="flex min-w-0 items-center gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm sm:block sm:p-6 lg:flex lg:items-center lg:gap-5"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl bg-[#84bd00] text-black sm:size-12">
                      {index === 2 ? (
                        <PlayCircle aria-hidden="true" className="size-5 sm:size-6" />
                      ) : (
                        <Camera aria-hidden="true" className="size-5 sm:size-6" />
                      )}
                    </span>
                    <div className="min-w-0 sm:mt-3 lg:mt-0">
                      <p className="text-2xl font-black sm:text-3xl">{fact.value}</p>
                      <p className="mt-1 text-xs font-bold leading-5 text-white/55 sm:text-sm">
                        {fact.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="project-gallery" className="scroll-mt-28 px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <Container>
          <WorkGallery />
        </Container>
      </section>

      <section className="px-4 pb-24 sm:px-6 sm:pb-28 lg:px-8">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-white px-7 py-14 text-center shadow-[0_25px_80px_rgba(16,18,16,0.12)] sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 h-24 w-72 -translate-x-1/2 rounded-full bg-[#84bd00]/20 blur-3xl"
            />
            <div className="relative mx-auto max-w-3xl">
              <p className="rf-eyebrow">Your project could be next</p>
              <h2 className="mt-5 text-4xl font-black leading-tight tracking-[-0.05em] sm:text-5xl">
                {BUSINESS.motto.full}
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#646964]">
                Tell us what needs attention and share any helpful photos. We&apos;ll
                review the details and help determine the next step.
              </p>
              <Link
                href="/contact#estimate-form"
                className="rf-button-primary mt-8 sm:w-auto"
              >
                Request an Estimate
                <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
