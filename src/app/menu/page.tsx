import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { MenuSection } from '@/components/MenuSection';
import { RevealOnScroll } from '@/components/RevealOnScroll';

export const metadata: Metadata = {
  title: 'Food Menu',
  description:
    'Explore our authentic Indian menu—curries, tandoori grill, naan, biryani, desserts, and Indian beverages in Osaka.',
};

export default function MenuPage() {
  return (
    <>
      <PageHero page="menu" />
      <RevealOnScroll>
        <MenuSection />
      </RevealOnScroll>
    </>
  );
}
