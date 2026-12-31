"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Pause,
  Play,
} from "lucide-react";
import {
  type FocusEvent,
  useCallback,
  useEffect,
  useState,
} from "react";

import Container from "@/components/layout/Container";
import { BUSINESS } from "@/config/business";
import { featuredWork } from "@/data/workProjects";

const slideDuration = 5500;

export default function WorkSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % featuredWork.length);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex(
      (current) => (current - 1 + featuredWork.length) % featuredWork.length,
    );
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || isInteracting || prefersReducedMotion) {
      return;
    }

    const timer = window.setTimeout(showNext, slideDuration);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isInteracting, isPaused, prefersReducedMotion, showNext]);

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsInteracting(false);
    }
  }

  const activeSlide = featuredWork[activeIndex];

  return (
    <section
      id="recent-work"
      className="relative overflow-hidden bg-[#101210] py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -left-40 top-12 size-96 rounded-full bg-[#84bd00]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 bottom-0 size-[30rem] rounded-full bg-[#84bd00]/10 blur-3xl"
      />

      <Container className="relative">
        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#9adc08]">
              Real local projects
            </p>
            <h2 className="mt-5 text-4xl font-black leading-[0.98] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              {BUSINESS.motto.lead}{" "}
              <span className="block text-[#84bd00]">
                {BUSINESS.motto.accent}
              </span>
            </h2>
          </div>

          <div className="lg:justify-self-end">
            <p className="max-w-xl text-lg leading-8 text-white/65">
              Browse a few recent repairs and installations completed for
              homeowners across the Michiana area.
            </p>
            <Link
              href="/work"
              className="mt-6 inline-flex items-center gap-2 font-black text-[#9adc08] transition-colors hover:text-white"
            >
              <Camera aria-hidden="true" className="size-5" />
              View every project photo
              <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
        </div>

        <div
          className="group relative mt-12"
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
          onFocusCapture={() => setIsInteracting(true)}
          onBlurCapture={handleBlur}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-[0_35px_100px_rgba(0,0,0,0.45)] sm:aspect-[16/10] lg:aspect-[16/8]">
            <Image
              key={activeSlide.src}
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 90vw, 1200px"
              className="animate-[rf-slide-reveal_650ms_ease-out] object-cover"
              priority={activeIndex === 0}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 lg:p-12">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.26em] text-[#9adc08] sm:text-sm">
                    {activeSlide.projectCategory}
                  </p>
                  <h3 className="mt-3 max-w-3xl text-3xl font-black tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    {activeSlide.projectTitle}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">
                    {activeSlide.caption}
                  </p>
                </div>

                <Link
                  href={activeSlide.href}
                  className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#84bd00] px-6 font-black text-black transition hover:-translate-y-0.5 hover:bg-[#9adc08]"
                >
                  See project
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Show previous project"
                className="flex size-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#84bd00] hover:bg-[#84bd00] hover:text-black"
              >
                <ArrowLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Show next project"
                className="flex size-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#84bd00] hover:bg-[#84bd00] hover:text-black"
              >
                <ArrowRight aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((current) => !current)}
                aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                className="flex size-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#84bd00] hover:bg-[#84bd00] hover:text-black"
              >
                {isPaused ? (
                  <Play aria-hidden="true" className="size-5 fill-current" />
                ) : (
                  <Pause aria-hidden="true" className="size-5 fill-current" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2" aria-label="Choose a project slide">
              {featuredWork.map((slide, index) => (
                <button
                  key={`${slide.src}-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show slide ${index + 1}: ${slide.projectTitle}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-10 bg-[#84bd00]"
                      : "w-2.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            Slide {activeIndex + 1} of {featuredWork.length}: {activeSlide.projectTitle}
          </p>
        </div>
      </Container>
    </section>
  );
}
