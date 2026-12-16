"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FAQ_KEYS = ["1", "2", "3", "4", "5"] as const;

export function FaqSection() {
  const t = useTranslations("faq");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_KEYS.map((k) => ({
      "@type": "Question",
      name: t(`q${k}`),
      acceptedAnswer: {
        "@type": "Answer",
        text: t(`a${k}`),
      },
    })),
  };

  return (
    <section className="bg-[#FAF6EE] py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          className="mb-10"
        />

        <div className="space-y-3">
          {FAQ_KEYS.map((k, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={k}
                className="overflow-hidden rounded-xl border border-accent/30 bg-white shadow-xs">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-serif text-base font-bold text-primary transition-colors hover:bg-primary/5 sm:text-lg cursor-pointer">
                  <span>{t(`q${k}`)}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-accent transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {t(`a${k}`)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
