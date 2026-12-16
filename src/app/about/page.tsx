import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { AboutSection } from '@/components/AboutSection';
import { RevealOnScroll } from '@/components/RevealOnScroll';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Mithila Indian Restaurant in Dotonbori, Osaka—authentic Indian food cooked by Indian chefs trained in India.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero page="about" />
      <RevealOnScroll>
        <AboutSection showReadMore={false} />
      </RevealOnScroll>
    </>
  );
}
