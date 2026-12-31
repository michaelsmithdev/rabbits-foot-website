import { Star } from "lucide-react";

import Container from "@/components/layout/Container";
import { BUSINESS } from "@/config/business";

export default function ReviewsTrust() {
  return (
    <section aria-label="Google rating" className="px-4 py-10 sm:px-6 lg:px-8">
      <Container>
        <div className="flex flex-col items-center gap-4 rounded-[2rem] bg-[#101210] px-7 py-10 text-center text-white shadow-[0_24px_70px_rgba(16,18,16,0.2)] sm:flex-row sm:justify-between sm:text-left">
          <div>
            <div className="flex items-center justify-center gap-1 sm:justify-start" aria-label="5.0 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} aria-hidden="true" className="size-7 fill-[#84bd00] text-[#84bd00]" />
              ))}
              <span className="ml-2 text-3xl font-black">5.0</span>
            </div>
            <p className="mt-2 text-lg font-bold text-white/80">
              18 Google reviews from Michiana customers
            </p>
            <p className="mt-1 text-white/60">
              Fully insured. Mon-Fri 8am-5pm, weekends by appointment.
            </p>
          </div>
          <a
            href={BUSINESS.googleReviewUrl}
            target="_blank"
            rel="noreferrer"
            className="rf-button-primary shrink-0 sm:w-auto"
          >
            Read our Google reviews
          </a>
        </div>
      </Container>
    </section>
  );
}
