"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { ROUTES } from "@/constants/routes";
import type { DishCardProps } from "@/types/menu";

export function DishCard({
  item,
  locale,
  inCartQty,
  justAdded,
  addLabel,
  addedLabel,
  onAdd,
  onUpdateQuantity,
}: DishCardProps) {
  const router = useRouter();

  function notifyAdded() {
    toast.success(`${item.name[locale]} added to Take Away`, {
      duration: 2500,
      action: {
        label: "View Order",
        onClick: () => router.push(ROUTES.TAKEAWAY),
      },
    });
  }

  return (
    <div className="group pointer-events-none relative mx-auto h-full w-full max-w-[290px] pt-20 sm:pt-24">
      <div className="pointer-events-auto relative flex h-full flex-col justify-between rounded-3xl border border-accent/25 bg-primary px-5 pb-5 pt-28 shadow-lg transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-105 group-hover:border-accent/60 group-hover:shadow-2xl sm:pt-32">
        <span className="plate-ripple pointer-events-none absolute -top-20 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full border-2 border-accent/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:-top-24 sm:h-52 sm:w-52" />
        <div className="plate-wiggle pointer-events-auto absolute -top-20 left-1/2 h-44 w-44 -translate-x-1/2 overflow-hidden rounded-full bg-white shadow-[0_18px_35px_rgba(212,175,55,0.35)] ring-2 ring-accent/70 transition-all duration-300 ease-out group-hover:shadow-[0_24px_45px_rgba(212,175,55,0.55)] sm:-top-24 sm:h-52 sm:w-52">
          <Image
            src={`/img/dishes/${item?.src}`}
            alt={`${item?.name[locale]} — Indian Dish at Mithila Restaurant Osaka`}
            fill
            sizes="(max-width: 640px) 176px, 208px"
            className="object-cover"
          />
        </div>

        <h3 className="flex min-h-[3.5rem] items-center justify-center text-center font-serif text-lg font-bold text-accent transition-colors line-clamp-2 sm:text-xl">
          {item.name[locale]}
        </h3>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/15 pt-4">
          <span className="rounded-full bg-accent/15 px-3.5 py-1 text-sm font-bold text-accent">
            {item.priceFormatted}
          </span>
          {inCartQty > 0 ? (
            <div className="inline-flex h-9 items-center gap-1.5 rounded-full border border-accent/40 bg-white/10 px-1">
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, inCartQty - 1)}
                aria-label="Decrease quantity"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-accent transition-colors hover:bg-accent hover:text-primary cursor-pointer">
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-6 text-center text-sm font-bold text-accent">
                {inCartQty}
              </span>
              <button
                type="button"
                onClick={() => {
                  onUpdateQuantity(item.id, inCartQty + 1);
                  notifyAdded();
                }}
                aria-label="Increase quantity"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-primary shadow-xs transition-colors hover:bg-accent-hover cursor-pointer">
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                onAdd(item);
                notifyAdded();
              }}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-all duration-200 cursor-pointer ${
                justAdded
                  ? "scale-105 bg-accent text-primary shadow-sm"
                  : "bg-accent text-primary hover:bg-accent-hover"
              }`}>
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  {addedLabel}
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  {addLabel}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
