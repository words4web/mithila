"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCart } from "./CartContext";
import { useLanguage } from "./LanguageContext";
import { MENU_MAP } from "@/data/menu";
import { ROUTES } from "@/constants/routes";
import { FormAlert } from "./ui/FormAlert";
import { TakeawayForm } from "./TakeawayForm";

export function TakeawayCheckout() {
  const { items, totalJpy, updateQuantity, removeItem, clearCart } = useCart();
  const { locale } = useLanguage();
  const t = useTranslations("takeaway");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-10 text-center shadow-xs">
        <ShoppingBag className="mx-auto h-12 w-12 text-accent" />
        <h2 className="mt-4 font-serif text-2xl font-bold text-primary">
          {t("emptyTitle")}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{t("emptySubtitle")}</p>
        {successMessage && (
          <div className="mt-4 text-left">
            <FormAlert type="success" message={successMessage} />
          </div>
        )}
        <Link
          href={ROUTES.MENU}
          className="mt-6 inline-block rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-white hover:bg-primary-light">
          {t("browseMenu")}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-6">
        <h2 className="font-serif text-2xl font-bold text-primary">
          Order Summary
        </h2>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="max-h-[520px] divide-y divide-slate-200 overflow-y-auto pr-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={`/img/dishes/${item.src}`}
                      alt={`${item.name} — Mithila Indian Restaurant Osaka`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-primary">
                      {MENU_MAP.get(item.id)?.name[locale] ?? item.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.priceFormatted} each
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <div className="inline-flex h-9 items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-primary shadow-xs transition-colors hover:bg-primary hover:text-white cursor-pointer"
                      aria-label="Decrease quantity">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-6 text-center text-sm font-bold text-primary">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shadow-xs transition-colors hover:bg-primary-light cursor-pointer"
                      aria-label="Increase quantity">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="ml-1 text-red-500 hover:text-red-700 cursor-pointer"
                    aria-label="Remove item">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-xl font-bold text-primary">
            <span>Total</span>
            <span className="text-xl font-bold tabular-nums text-primary">
              ¥{totalJpy.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <TakeawayForm
        items={items}
        totalJpy={totalJpy}
        onSuccess={(msg) => {
          setSuccessMessage(msg);
          clearCart();
        }}
      />
    </div>
  );
}
