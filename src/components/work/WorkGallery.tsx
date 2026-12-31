"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  PlayCircle,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import BeforeAfter from "@/components/work/BeforeAfter";
import { galleryProjects } from "@/data/galleryProjects";
import { workProjects as existingWorkProjects } from "@/data/workProjects";

const workProjects = [...existingWorkProjects, ...galleryProjects];

type Selection = {
  projectIndex: number;
  imageIndex: number;
};

export default function WorkGallery() {
  const [selection, setSelection] = useState<Selection | null>(null);

  const closeLightbox = useCallback(() => setSelection(null), []);

  const showPrevious = useCallback(() => {
    setSelection((current) => {
      if (!current) {
        return current;
      }

      const imageCount = workProjects[current.projectIndex].images.length;

      return {
        ...current,
        imageIndex: (current.imageIndex - 1 + imageCount) % imageCount,
      };
    });
  }, []);

  const showNext = useCallback(() => {
    setSelection((current) => {
      if (!current) {
        return current;
      }

      const imageCount = workProjects[current.projectIndex].images.length;

      return {
        ...current,
        imageIndex: (current.imageIndex + 1) % imageCount,
      };
    });
  }, []);

  useEffect(() => {
    if (!selection) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showPrevious();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeLightbox, selection, showNext, showPrevious]);

  const selectedProject = selection
    ? workProjects[selection.projectIndex]
    : null;
  const selectedImage =
    selection && selectedProject
      ? selectedProject.images[selection.imageIndex]
      : null;

  return (
    <>
      <div className="grid gap-24 lg:gap-32">
        {workProjects.map((project, projectIndex) => (
          <article
            key={project.slug}
            id={project.slug}
            className="scroll-mt-32"
          >
            <div className="grid gap-6 border-b border-black/10 pb-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
              <div>
                <p className="rf-eyebrow">{project.category}</p>
                <h2 className="mt-4 text-4xl font-black leading-none tracking-[-0.045em] text-[#101210] sm:text-5xl">
                  {project.title}
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-[#646964] lg:justify-self-end">
                {project.summary}
              </p>
            </div>

            {project.beforeAfter ? (
              <BeforeAfter
                before={project.beforeAfter.before}
                after={project.beforeAfter.after}
                title={project.title}
              />
            ) : null}

            <div className="mt-8 grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.images.map((image, imageIndex) => {
                const isFeature = imageIndex === 0;

                return (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setSelection({ projectIndex, imageIndex })}
                    aria-label={`Open larger image: ${image.caption}`}
                    className={`group relative overflow-hidden rounded-[1.5rem] border border-black/10 bg-white text-left shadow-[0_16px_45px_rgba(16,18,16,0.08)] ${
                      isFeature
                        ? "sm:col-span-2 sm:row-span-2"
                        : "sm:col-span-1"
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes={
                        isFeature
                          ? "(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 55vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 25vw"
                      }
                      loading="lazy"
                      style={{ objectPosition: image.position }}
                      className="object-cover transition duration-500 group-hover:scale-[1.035]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                      <p className="text-sm font-black leading-5 text-white sm:text-base">
                        {image.caption}
                      </p>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#84bd00] text-black shadow-lg transition group-hover:scale-110">
                        <Expand aria-hidden="true" className="size-4" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {project.video ? (
              <div className="mt-8 grid gap-7 overflow-hidden rounded-[2rem] border border-black/10 bg-[#101210] p-6 text-white shadow-[0_22px_65px_rgba(16,18,16,0.14)] sm:p-8 lg:grid-cols-[0.65fr_1.35fr] lg:items-center lg:p-10">
                <div>
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-[#84bd00] text-black">
                    <PlayCircle aria-hidden="true" className="size-7" />
                  </span>
                  <p className="mt-6 text-xs font-black uppercase tracking-[0.25em] text-[#9adc08]">
                    Project video
                  </p>
                  <h3 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                    {project.video.title}
                  </h3>
                  <p className="mt-4 leading-7 text-white/65">
                    {project.video.description}
                  </p>
                </div>

                <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[1.5rem] border border-white/15 bg-black shadow-2xl">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={project.video.poster}
                    className="aspect-[9/16] w-full object-cover"
                    aria-label={project.video.title}
                  >
                    <source src={project.video.src} type="video/mp4" />
                    Your browser does not support HTML video.
                  </video>
                </div>
              </div>
            ) : null}
          </article>
        ))}
      </div>

      {selection && selectedProject && selectedImage ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} image viewer`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-10 flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-[#84bd00] hover:text-black sm:right-8 sm:top-8"
          >
            <X aria-hidden="true" className="size-6" />
          </button>

          <button
            type="button"
            onClick={showPrevious}
            aria-label="Show previous image"
            className="absolute bottom-5 left-4 z-10 flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-[#84bd00] hover:text-black sm:bottom-auto sm:left-8 sm:top-1/2 sm:-translate-y-1/2"
          >
            <ArrowLeft aria-hidden="true" className="size-6" />
          </button>

          <div className="relative h-[72vh] w-[92vw] max-w-6xl sm:h-[82vh] sm:w-[82vw]">
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              fill
              sizes="92vw"
              className="object-contain"
              priority
            />
          </div>

          <div className="absolute inset-x-20 bottom-5 text-center text-white sm:inset-x-32 sm:bottom-8">
            <p className="font-black">{selectedImage.caption}</p>
            <p className="mt-1 text-xs text-white/55">
              {selection.imageIndex + 1} of {selectedProject.images.length}
            </p>
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Show next image"
            className="absolute bottom-5 right-4 z-10 flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-[#84bd00] hover:text-black sm:bottom-auto sm:right-8 sm:top-1/2 sm:-translate-y-1/2"
          >
            <ArrowRight aria-hidden="true" className="size-6" />
          </button>
        </div>
      ) : null}
    </>
  );
}
