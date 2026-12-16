"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  CalendarCheck,
  Home,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { BOTTOM_TABS } from "@/data/navigation";
import { useCart } from "@/components/CartContext";

const TAB_ICONS = {
  home: Home,
  menu: UtensilsCrossed,
  order: ShoppingBag,
  book: CalendarCheck,
} as const;

export function BottomNav() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const t = useTranslations("nav");

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed -bottom-px left-0 right-0 z-50 w-full border-t border-white/15 bg-primary pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="grid w-full grid-cols-4">
        {BOTTOM_TABS.map(({ href, label, icon, isCart }) => {
          const active = pathname === href;
          const Icon = TAB_ICONS[icon];
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex flex-col items-center justify-center gap-1 py-2 text-[11px] transition-colors ${
                active
                  ? "bg-white/10 font-bold text-accent"
                  : "font-medium text-white/70 hover:text-white"
              }`}>
              {active && (
                <span className="absolute inset-x-3 top-0 h-1 rounded-b-full bg-accent" />
              )}
              <span
                className={`relative rounded-full px-4 py-1 transition-all ${
                  active ? "bg-accent text-primary shadow-sm" : ""
                }`}>
                <Icon className="h-5 w-5" />
                {isCart && totalItems > 0 && (
                  <span
                    className={`absolute right-0.5 top-0 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold ${
                      active
                        ? "bg-primary text-accent"
                        : "bg-accent text-primary"
                    }`}>
                    {totalItems}
                  </span>
                )}
              </span>
              <span>{t(label.toLowerCase() as "home" | "menu" | "order" | "book")}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
