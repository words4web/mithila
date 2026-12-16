"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { ROUTES } from "@/constants/routes";
import { OpenStatusPill } from "@/components/OpenStatusPill";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative flex min-h-[460px] w-full items-center justify-center overflow-hidden bg-[#071f17] py-16 text-center text-white sm:py-20 lg:aspect-[5/2] lg:min-h-0">
      <video
        src="/videos/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-label="Tandoori chicken and kebabs grilled at Mithila Indian Restaurant, Dotonbori, Osaka"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#071f17]/55 via-[#071f17]/40 to-[#071f17]/65" />

      <div className="scroll-hero-left relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <div
            className="animate-fade-in-up flex flex-wrap items-center justify-center gap-2.5"
            style={{ animationDelay: "1500ms", animationFillMode: "both" }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-[#071f17]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-accent backdrop-blur-xs sm:text-xs">
              <span className="text-accent">✦</span>
              {t("badge")}
              <span className="text-accent">✦</span>
            </span>
            <OpenStatusPill />
          </div>

          <h1
            className="animate-fade-in-up mt-6 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "1650ms", animationFillMode: "both" }}>
            {t("titlePrefix")}{" "}
            <span className="animate-shimmer italic bg-gradient-to-r from-accent via-yellow-200 to-accent bg-[length:200%_auto] bg-clip-text text-transparent">
              {t("titleHighlight")}
            </span>{" "}
            {t("titleSuffix")}
          </h1>

          <p
            className="animate-fade-in-up mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl"
            style={{ animationDelay: "1800ms", animationFillMode: "both" }}>
            {t("subtitle")}
          </p>

          <div
            className="animate-fade-in-up mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
            style={{ animationDelay: "1950ms", animationFillMode: "both" }}>
            <Link
              href={ROUTES.BOOKING}
              className="w-full rounded-full bg-accent px-8 py-4 text-center text-sm font-bold uppercase tracking-wider text-primary shadow-xl transition-all hover:scale-[1.03] hover:bg-accent-hover sm:w-auto">
              {t("bookCta")}
            </Link>
            <Link
              href={ROUTES.TAKEAWAY}
              className="animate-water-pulse w-full rounded-full border-2 border-accent bg-[#071f17]/50 px-8 py-4 text-center text-sm font-bold uppercase tracking-wider text-accent backdrop-blur-xs transition-all hover:scale-[1.03] hover:bg-accent hover:text-primary sm:w-auto">
              {t("takeawayCta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
