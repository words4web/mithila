"use client";

import { useEffect, useRef, useState } from "react";
import {
  IceCreamCone,
  Moon,
  Search,
  Sparkles,
  Sun,
  Utensils,
  Wine,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  BEVERAGE_ITEMS,
  DESERT_ITEMS,
  DINNER_ITEMS,
  LUNCH_ITEMS,
  MENU_ITEMS,
  MENU_TABS,
  SPECIAL_ITEMS,
} from "@/data/menu";
import type { MenuCategory } from "@/types/menu";
import { SectionHeading } from "./ui/SectionHeading";
import { Button } from "./ui/Button";
import { Pagination } from "./ui/Pagination";
import { DishCard } from "./DishCard";
import { useCart } from "./CartContext";
import { useLanguage } from "./LanguageContext";

const TAB_ICONS: Record<MenuCategory, typeof Utensils> = {
  All: Utensils,
  Special: Sparkles,
  Lunch: Sun,
  Dinner: Moon,
  Beverages: Wine,
  Deserts: IceCreamCone,
};

export function MenuSection() {
  const [activeTab, setActiveTab] = useState<MenuCategory>("All");
  const [page, setPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(9);
  const [search, setSearch] = useState("");
  const [addedId, setAddedId] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const { items, addItem, updateQuantity } = useCart();
  const { locale } = useLanguage();
  const t = useTranslations("menu");

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("search");
    if (q) {
      queueMicrotask(() => {
        setSearch(q);
        setActiveTab("All");
        setPage(1);
      });
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setItemsPerPage(mq.matches ? 9 : 8);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const sourceItems =
    activeTab === "Special"
      ? SPECIAL_ITEMS
      : activeTab === "Lunch"
        ? LUNCH_ITEMS
        : activeTab === "Dinner"
          ? DINNER_ITEMS
          : activeTab === "Beverages"
            ? BEVERAGE_ITEMS
            : activeTab === "Deserts"
              ? DESERT_ITEMS
              : MENU_ITEMS;
  const query = search.trim().toLowerCase();
  const filteredItems = query
    ? sourceItems.filter((item) =>
        item.name[locale].toLowerCase().includes(query),
      )
    : sourceItems;

  const effectiveItemsPerPage = activeTab === "All" ? 15 : itemsPerPage;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / effectiveItemsPerPage),
  );
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * effectiveItemsPerPage;
  const visibleItems = filteredItems.slice(
    startIndex,
    startIndex + effectiveItemsPerPage,
  );

  function handleAdd(item: (typeof MENU_ITEMS)[number]) {
    addItem(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 900);
  }

  return (
    <section
      data-section="menu"
      className="relative overflow-x-clip bg-[#FAF6EE] pt-24 pb-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%230F3D2E' stroke-width='1'%3E%3Ccircle cx='40' cy='40' r='30'/%3E%3Ccircle cx='40' cy='40' r='16'/%3E%3Cpath d='M40 4 L46 34 L76 40 L46 46 L40 76 L34 46 L4 40 L34 34 Z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          className="menu-heading-scroll scroll-heading-spin"
        />

        <div className="mt-10 flex justify-center menu-tabs-scroll">
          <div
            data-testid="menu-tabs"
            className="grid w-full grid-cols-3 gap-1 rounded-2xl border border-accent/40 bg-white p-1.5 shadow-sm ring-1 ring-accent/20 ring-offset-4 ring-offset-[#FAF6EE] sm:inline-flex sm:w-auto sm:flex-wrap sm:justify-center sm:gap-1.5">
            {MENU_TABS.map((tab, idx) => {
              const active = activeTab === tab.id;
              const Icon = TAB_ICONS[tab.id];
              const tabAnimClass =
                idx < 3 ? "scroll-tab-left" : "scroll-tab-right";
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setPage(1);
                  }}
                  className={`${tabAnimClass} inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all duration-300 cursor-pointer sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${
                    active
                      ? "bg-primary text-accent shadow-md"
                      : "text-slate-600 hover:bg-primary/5 hover:text-primary"
                  }`}>
                  <Icon className="h-4 w-4" />
                  <span>{t(`tabs.${tab.id}.label`)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          <div className="relative mb-8">
            <div className="mx-auto max-w-md">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search dishes..."
                  className="w-full rounded-full border border-accent/40 bg-white py-3 pl-11 pr-10 text-sm text-slate-800 shadow-xs transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setPage(1);
                    }}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {visibleItems?.length === 0 ? (
            <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xs">
              <Search className="mx-auto h-10 w-10 text-accent" />
              <p className="mt-3 font-serif text-lg font-bold text-primary">
                No dishes found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                No menu items matched &ldquo;{search}&rdquo;.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-5"
                onClick={() => {
                  setSearch("");
                  setPage(1);
                }}>
                Clear Search
              </Button>
            </div>
          ) : (
            <div
              ref={gridRef}
              key={`${activeTab}-${safePage}-${query}`}
              className="group/grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item, idx) => {
                const dirClass =
                  idx % 3 === 0
                    ? "scroll-card-left"
                    : idx % 3 === 1
                      ? "scroll-card-bottom"
                      : "scroll-card-right";
                return (
                  <div key={item.id} className="pointer-events-none">
                    <DishCard
                      item={item}
                      locale={locale}
                      inCartQty={
                        items.find((c) => c.id === item.id)?.quantity ?? 0
                      }
                      justAdded={addedId === item.id}
                      addLabel={t("addTakeaway")}
                      addedLabel={t("added")}
                      onAdd={handleAdd}
                      onUpdateQuantity={updateQuantity}
                    />
                  </div>
                );
              })}
            </div>
          )}

          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>
    </section>
  );
}
