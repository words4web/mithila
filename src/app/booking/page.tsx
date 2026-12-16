import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/BookingForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Book A Table",
  description:
    "Reserve your table online at Mithila Indian Restaurant in Dotonbori, Osaka.",
};

export default function BookingPage() {
  return (
    <>
      <PageHero page="booking" />

      <RevealOnScroll>
        <section className="relative overflow-x-clip bg-[#FAF6EE] py-16 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%230F3D2E' stroke-width='1'%3E%3Ccircle cx='40' cy='40' r='30'/%3E%3Ccircle cx='40' cy='40' r='16'/%3E%3Cpath d='M40 4 L46 34 L76 40 L46 46 L40 76 L34 46 L4 40 L34 34 Z'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "80px 80px",
            }}
          />
          <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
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
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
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
