import { HeroSection } from "@/components/HeroSection";
import { MenuSection } from "@/components/MenuSection";
import { BookingForm } from "@/components/BookingForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <RevealOnScroll>
        <MenuSection />
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="bg-primary py-16 text-white sm:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="relative h-full min-h-[480px] overflow-hidden rounded-xl border border-accent/30 shadow-xl lg:col-span-7 lg:min-h-[580px]">
                <video
                  src="/videos/reservation.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full min-h-[480px] w-full object-cover lg:min-h-[580px]"
                />
              </div>
              <div className="rounded-xl bg-white p-6 text-slate-900 shadow-xl sm:p-8 lg:col-span-5">
                <SectionHeading
                  eyebrow="Reservation"
                  title="Book A Table Online"
                  align="left"
                  className="mb-6"
                />
                <BookingForm />
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </>
  );
}
