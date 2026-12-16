import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { TakeawayCheckout } from '@/components/TakeawayCheckout';
import { RevealOnScroll } from '@/components/RevealOnScroll';

export const metadata: Metadata = {
  title: 'Order Online | Take Away & Home Delivery',
  description:
    'Order authentic Indian food for Take Away / Pickup or Home Delivery from Mithila Indian Restaurant in Dotonbori, Osaka. Pay online with PayPal, at the counter, or cash on delivery.',
};

export default function OrderPage() {
  return (
    <>
      <PageHero page="takeaway" />

      <RevealOnScroll>
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <TakeawayCheckout />
          </div>
        </section>
      </RevealOnScroll>
    </>
  );
}
