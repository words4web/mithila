"use client";

import Image from "next/image";
import Link from "next/link";
import { Award, Flame, Utensils } from "lucide-react";
import { useTranslations } from "next-intl";
import { CounterStat } from "./CounterStat";
import { SectionHeading } from "./ui/SectionHeading";
import { ROUTES } from "@/constants/routes";

const ABOUT_HIGHLIGHTS = [
  {
    icon: Utensils,
    titleKey: "highlights.chefsTitle",
    descKey: "highlights.chefsDesc",
  },
  {
    icon: Flame,
    titleKey: "highlights.spicesTitle",
    descKey: "highlights.spicesDesc",
  },
  {
    icon: Award,
    titleKey: "highlights.hospitalityTitle",
    descKey: "highlights.hospitalityDesc",
  },
] as const;

export function AboutSection({
  showReadMore = true,
}: {
  showReadMore?: boolean;
}) {
  const t = useTranslations("about");
  const tNav = useTranslations("nav");

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl border border-accent/20 shadow-lg">
              <Image
                src="/img/brand/mithila-osaka-interior.jpg"
                alt="Mithila Indian Restaurant Interior in Dotonbori, Osaka"
                width={400}
                height={400}
                className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-60"
              />
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl shadow-md">
              <Image
                src="/img/brand/mithila-indian-dishes-osaka.jpg"
                alt="Authentic Indian Dishes at Mithila Restaurant, Osaka"
                width={400}
                height={400}
                className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-60"
              />
            </div>
            <div className="overflow-hidden rounded-2xl shadow-md">
              <Image
                src="/img/brand/mithila-indian-curries-osaka.jpg"
                alt="Freshly Prepared Indian Curries at Mithila, Osaka"
                width={400}
                height={400}
                className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-60"
              />
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl shadow-md">
              <Image
                src="/img/brand/mithila-dining-experience-osaka.jpg"
                alt="Indian Dining Experience at Mithila Restaurant, Osaka"
                width={400}
                height={400}
                className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-60"
              />
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={t("eyebrow")}
              title={t("title")}
              align="left"
            />
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {t("story")}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-surface p-4 shadow-xs">
                <CounterStat
                  target={15}
                  eyebrow={t("yearsEyebrow")}
                  label={t("yearsLabel")}
                />
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-surface p-4 shadow-xs">
                <CounterStat
                  target={50}
                  eyebrow={t("chefsEyebrow")}
                  label={t("chefsLabel")}
                />
              </div>
            </div>

            {showReadMore && (
              <div className="mt-8">
                <Link
                  href={ROUTES.ABOUT}
                  className="inline-block rounded-full bg-primary px-7 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary-light">
                  {t("readMore")}
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {ABOUT_HIGHLIGHTS.map(({ icon: Icon, titleKey, descKey }) => (
            <div
              key={titleKey}
              className="rounded-2xl border border-slate-200/80 bg-surface p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-md">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-serif text-lg font-bold text-primary">
                {t(titleKey)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(descKey)}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-primary p-8 text-white shadow-xl sm:flex-row sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Dotonbori, Osaka
            </p>
            <h3 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">
              {t("title")}
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={ROUTES.MENU}
              className="rounded-full border border-accent px-6 py-3 text-sm font-bold uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-primary">
              {tNav("menu")}
            </Link>
            <Link
              href={ROUTES.BOOKING}
              className="rounded-full bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary transition-colors hover:bg-accent-hover">
              {tNav("bookTable")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
