import EstimateCTA from "@/components/sections/EstimateCTA";
import FAQ from "@/components/sections/FAQ";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import ReviewsTrust from "@/components/sections/ReviewsTrust";
import Services from "@/components/sections/Services";
import WhyChoose from "@/components/sections/WhyChoose";
import WorkSlideshow from "@/components/sections/WorkSlideshow";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <ReviewsTrust />
      <WorkSlideshow />
      <Services />
      <WhyChoose />
      <Process />
      <FAQ />
      <EstimateCTA />
    </main>
  );
}
