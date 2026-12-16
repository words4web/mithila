"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { ROUTES } from "@/constants/routes";
import type { PageHeroProps } from "@/types/ui";

export function PageHero({ page }: PageHeroProps) {
  const tNav = useTranslations("nav");
  const tAbout = useTranslations("about");
  const tMenu = useTranslations("menu");
  const tContact = useTranslations("contact");
  const tBooking = useTranslations("booking");
  const tHero = useTranslations("hero");

  const labels: Record<
    PageHeroProps["page"],
    { title: string; breadcrumb: string; subtitle: string }
  > = {
    about: {
      title: tAbout("eyebrow"),
      breadcrumb: tNav("about"),
      subtitle: "Authentic Indian heritage & hospitality in the heart of Osaka",
    },
    menu: {
      title: tMenu("eyebrow"),
      breadcrumb: tNav("menu"),
      subtitle: "Traditional curries, tandoori classics & handcrafted breads",
    },
    contact: {
      title: tContact("eyebrow"),
      breadcrumb: tNav("contact"),
      subtitle: "Visit us in Dotonbori or reach out for private dining",
    },
    booking: {
      title: tBooking("title"),
      breadcrumb: tNav("book"),
      subtitle: "Reserve your table for an unforgettable dining experience",
    },
    takeaway: {
      title: tNav("order"),
      breadcrumb: tNav("order"),
      subtitle: "Freshly prepared in Dotonbori — Take Away or Home Delivery",
    },
  };

  const { title, breadcrumb, subtitle } = labels[page];

  return (
    <section className="relative overflow-hidden border-b-2 border-accent/40 bg-primary py-10 text-center text-white ring-1 ring-inset ring-accent/20 sm:py-14">
      <div className="animate-luxury-zoom absolute inset-0 z-0 bg-[url('/img/brand/bg-hero.jpg')] bg-cover bg-center" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-br from-[#071f17]/85 via-primary/75 to-primary-light/70" />
      <div className="pointer-events-none absolute -top-20 left-1/2 z-[1] h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl px-4">
        <nav
          aria-label="Breadcrumb"
          className="animate-fade-in-up inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-[#071f17]/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur-xs">
          <Link href={ROUTES.HOME} className="text-accent hover:underline">
            {tNav("home")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-accent/70" />
          <span className="text-white">{breadcrumb}</span>
        </nav>

        <h1 className="animate-fade-in-up-delay-1 mt-5 font-serif text-4xl font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-accent/80" />
          <span className="text-xs text-accent">✦</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-accent/80" />
        </div>

        <p className="mt-3 text-sm text-white/85 sm:text-base">{subtitle}</p>
      </div>
    </section>
  );
}
