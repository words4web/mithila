"use client";

import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BookingSectionHeading() {
  const t = useTranslations("booking");

  return (
    <SectionHeading
      eyebrow={t("eyebrow")}
      title={t("title")}
      align="left"
      className="mb-4"
    />
  );
}
