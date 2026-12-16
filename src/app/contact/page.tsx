import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ContactForm } from '@/components/ContactForm';
import { ContactInfoCards } from '@/components/ContactInfoCards';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { RESTAURANT_INFO } from '@/data/restaurant';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Mithila Indian Restaurant in Dotonbori, Osaka for enquiries, private events, or directions.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero page="contact" />

      <RevealOnScroll>
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ContactInfoCards />

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                <iframe
                  title="Mithila Indian Restaurant Location"
                  src={RESTAURANT_INFO.googleMapsEmbedUrl}
                  className="h-full min-h-[380px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </>
  );
}
