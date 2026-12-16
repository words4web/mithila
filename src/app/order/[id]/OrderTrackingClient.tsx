"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  Package,
  Truck,
} from "lucide-react";
import type { CartItem, OrderStatus, OrderType } from "@/types/takeaway";

interface OrderData {
  id: string;
  name: string;
  order_type: OrderType;
  delivery_address: string | null;
  order_status: OrderStatus;
  pickup_time: string;
  items: CartItem[];
  total_jpy: number;
  payment_method: string;
  payment_status: string;
  special_instructions: string | null;
  created_at: string;
}

const STEPS: { key: OrderStatus; label: string; icon: typeof Clock }[] = [
  { key: "RECEIVED", label: "Order Received", icon: Package },
  { key: "PREPARING", label: "Preparing", icon: ChefHat },
  { key: "OUT_FOR_DELIVERY", label: "Out for Delivery", icon: Truck },
  { key: "COMPLETED", label: "Completed", icon: CheckCircle2 },
];

export function OrderTrackingClient() {
  const { id } = useParams<{ id: string }>();
  const t = useTranslations("orderTracking");
  const tTakeaway = useTranslations("takeaway");
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;

    async function fetchOrder() {
      try {
        const res = await fetch(`/api/orders/${id}`);
        const data = await res.json();
        if (!active) return;
        if (!res.ok || !data.order) {
          setError(data.error || "Order not found");
        } else {
          setOrder(data.order);
        }
      } catch {
        if (active) setError("Unable to load order status.");
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchOrder();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-slate-600">
        {t("loading")}
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-primary">
          {t("notFound")}
        </h1>
        <p className="mt-3 text-slate-600">{error}</p>
        <Link
          href="/order"
          className="mt-6 inline-block rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary/90">
          {t("backToOrder")}
        </Link>
      </div>
    );
  }

  const visibleSteps =
    order.order_type === "pickup"
      ? STEPS.filter((s) => s.key !== "OUT_FOR_DELIVERY")
      : STEPS;

  const currentStepIndex = Math.max(
    0,
    visibleSteps.findIndex((s) => s.key === order.order_status),
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              {order.order_type === "delivery"
                ? tTakeaway("deliveryOption")
                : tTakeaway("pickupOption")}
            </p>
            <h1 className="mt-1 font-serif text-2xl font-bold text-primary sm:text-3xl">
              {t("thankYou")} {order.name}!
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {t("orderId")} {order.id}
            </p>
          </div>
          <span className="rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary">
            {order.payment_status} ({order.payment_method.toUpperCase()})
          </span>
        </div>

        {/* Status Stepper */}
        <div className="my-8">
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-slate-500">
            {t("orderStatus")}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {visibleSteps.map((step, idx) => {
              const Icon = step.icon;
              const isDone = idx <= currentStepIndex;
              const stepLabel =
                step.key === "RECEIVED"
                  ? t("stepReceived")
                  : step.key === "PREPARING"
                    ? t("stepPreparing")
                    : step.key === "OUT_FOR_DELIVERY"
                      ? t("stepOutForDelivery")
                      : t("stepCompleted");
              return (
                <div
                  key={step.key}
                  className={`flex items-center gap-3 rounded-xl border p-3.5 sm:flex-col sm:text-center ${
                    isDone
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-slate-200 bg-slate-50 text-slate-400"
                  }`}>
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="text-xs font-bold">{stepLabel}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery Address / Time */}
        <div className="mb-6 space-y-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>
              <strong>
                {order.order_type === "delivery"
                  ? tTakeaway("deliveryTime")
                  : tTakeaway("pickupTime")}
                :
              </strong>{" "}
              {order.pickup_time}
            </span>
          </div>
          {order.order_type === "delivery" && order.delivery_address && (
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <strong>{tTakeaway("deliveryAddress")}:</strong>{" "}
                {order.delivery_address}
              </span>
            </div>
          )}
        </div>

        {/* Items */}
        <div className="space-y-3 border-t border-slate-200 pt-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            {tTakeaway("orderSummary")}
          </h2>
          <ul className="divide-y divide-slate-100">
            {order.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-2 text-sm">
                <span className="text-slate-800">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-semibold text-slate-900">
                  ¥{(item.priceYen * item.quantity).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-primary">
            <span>{tTakeaway("total")}</span>
            <span>¥{order.total_jpy.toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-block rounded-full border border-primary px-6 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-white transition-colors">
            {t("returnHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}
