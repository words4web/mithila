import { HeroSection } from "@/components/HeroSection";
import { MenuSection } from "@/components/MenuSection";
import { BookingForm } from "@/components/BookingForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { FaqSection } from "@/components/FaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <RevealOnScroll>
        <MenuSection />
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="bg-primary py-16 text-white sm:py-20">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-0">
              <div className="relative min-h-[420px] w-full overflow-hidden rounded-xl border border-accent/30 shadow-xl lg:col-span-7 lg:min-h-0 lg:rounded-r-none">
                <video
                  src="/videos/reservation.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="w-full rounded-xl bg-white p-5 text-slate-900 shadow-xl sm:p-6 lg:col-span-5 lg:rounded-l-none">
                <SectionHeading
                  eyebrow="Reservation"
                  title="Book A Table Online"
                  align="left"
                  className="mb-4"
                />
                <BookingForm />
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <FaqSection />
      </RevealOnScroll>
    </>
  );
}
