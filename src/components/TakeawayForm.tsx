"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { takeawaySchema } from "@/lib/validations";
import { Input } from "./ui/Input";
import { Textarea } from "./ui/Textarea";
import { Button } from "./ui/Button";
import { FormAlert } from "./ui/FormAlert";
import type { CartItem, OrderType, PaymentMethod } from "@/types/takeaway";

interface TakeawayFormProps {
  items: CartItem[];
  totalJpy: number;
  onSuccess: (message: string) => void;
}

export function TakeawayForm({
  items,
  totalJpy,
  onSuccess,
}: TakeawayFormProps) {
  const router = useRouter();
  const t = useTranslations("takeaway");
  const [orderType, setOrderType] = useState<OrderType>("pickup");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    null,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const paypalClientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "";

  function validateForm() {
    setErrors({});
    if (!paymentMethod) {
      setErrorMessage("Please select a payment method.");
      return null;
    }

    const parsed = takeawaySchema.safeParse({
      name,
      phone,
      email,
      orderType,
      deliveryAddress,
      pickupTime,
      items: items.map((i) => ({ id: i.id, quantity: i.quantity })),
      paymentMethod,
      specialInstructions,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const [key, val] of Object.entries(
        parsed.error.flatten().fieldErrors,
      )) {
        if (val?.[0]) fieldErrors[key] = val[0];
      }
      setErrors(fieldErrors);
      return null;
    }
    return parsed.data;
  }

  async function handleCounterSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    const valid = validateForm();
    if (!valid) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/takeaway", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(valid),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Could not place takeaway order.");
        return;
      }
      onSuccess(
        data.message ||
          (orderType === "delivery"
            ? "Delivery order confirmed!"
            : "Take Away order confirmed!"),
      );
      if (data.orderId) {
        router.push(`/order/${data.orderId}`);
      }
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6 lg:self-start">
      <h2 className="font-serif text-2xl font-bold text-primary">
        {orderType === "delivery" ? t("deliveryDetails") : t("pickupDetails")}
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            setOrderType("pickup");
            setErrorMessage(null);
          }}
          className={`rounded-md border p-2.5 text-sm font-semibold transition-colors cursor-pointer ${
            orderType === "pickup"
              ? "border-primary bg-primary text-white"
              : "border-slate-300 bg-white text-slate-700 hover:border-primary/50"
          }`}>
          {t("pickupOption")}
        </button>
        <button
          type="button"
          onClick={() => {
            setOrderType("delivery");
            setErrorMessage(null);
          }}
          className={`rounded-md border p-2.5 text-sm font-semibold transition-colors cursor-pointer ${
            orderType === "delivery"
              ? "border-primary bg-primary text-white"
              : "border-slate-300 bg-white text-slate-700 hover:border-primary/50"
          }`}>
          {t("deliveryOption")}
        </button>
      </div>

      <form onSubmit={handleCounterSubmit} className="mt-4 space-y-4">
        {errorMessage && <FormAlert type="error" message={errorMessage} />}

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="takeaway-name"
            label="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
            required
          />
          <Input
            id="takeaway-phone"
            label="Phone No."
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={errors.phone}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="takeaway-email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            required
          />
          <Input
            id="takeaway-time"
            label={
              orderType === "delivery"
                ? "Delivery Date & Time"
                : "Pickup Date & Time"
            }
            type="datetime-local"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
            error={errors.pickupTime}
            required
          />
        </div>

        {orderType === "delivery" && (
          <Textarea
            id="delivery-address"
            label="Delivery Address"
            rows={2}
            placeholder="Building name, room number, street, Osaka..."
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            error={errors.deliveryAddress}
            required
          />
        )}

        <Textarea
          id="takeaway-notes"
          label="Special Instructions (Optional)"
          rows={2}
          value={specialInstructions}
          onChange={(e) => setSpecialInstructions(e.target.value)}
        />

        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-700">Payment Method</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setPaymentMethod("counter");
                setErrorMessage(null);
              }}
              className={`rounded-md border p-3 text-sm font-semibold transition-colors cursor-pointer ${
                paymentMethod === "counter"
                  ? "border-primary bg-primary text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-primary/50"
              }`}>
              {orderType === "delivery" ? "Cash on Delivery" : "Pay at Counter"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPaymentMethod("paypal");
                setErrorMessage(null);
              }}
              className={`rounded-md border p-3 text-sm font-semibold transition-colors cursor-pointer ${
                paymentMethod === "paypal"
                  ? "border-primary bg-primary text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-primary/50"
              }`}>
              Pay with PayPal
            </button>
          </div>
        </div>

        {paymentMethod === "counter" && (
          <Button
            type="submit"
            size="lg"
            isLoading={isLoading}
            className="w-full">
            Confirm {orderType === "delivery" ? "Delivery" : "Take Away"} Order
            (¥{totalJpy.toLocaleString()})
          </Button>
        )}

        {paymentMethod === "paypal" &&
          (paypalClientId ? (
            <PayPalScriptProvider
              options={{ clientId: paypalClientId, currency: "JPY" }}>
              <PayPalButtons
                style={{ layout: "vertical" }}
                createOrder={async () => {
                  const valid = validateForm();
                  if (!valid) {
                    throw new Error(
                      "Please fill in all required pickup fields",
                    );
                  }
                  const res = await fetch("/api/paypal/create-order", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ items: valid.items }),
                  });
                  const json = await res.json();
                  if (!res.ok || !json.data?.orderId) {
                    throw new Error(
                      json.error || "Failed to create PayPal order",
                    );
                  }
                  return json.data.orderId as string;
                }}
                onApprove={async (data) => {
                  const res = await fetch("/api/paypal/capture-order", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      orderId: data.orderID,
                      name,
                      phone,
                      email,
                      orderType,
                      deliveryAddress,
                      pickupTime,
                      items: items.map((i) => ({
                        id: i.id,
                        quantity: i.quantity,
                      })),
                      paymentMethod: "paypal",
                      specialInstructions,
                    }),
                  });
                  const json = await res.json();
                  if (!res.ok) {
                    setErrorMessage(json.error || "Payment capture failed.");
                    return;
                  }
                  onSuccess(
                    json.message || "Payment successful! Order confirmed.",
                  );
                  if (json.orderId) {
                    router.push(`/order/${json.orderId}`);
                  }
                }}
                onError={() => {
                  setErrorMessage("PayPal checkout encountered an error.");
                }}
              />
            </PayPalScriptProvider>
          ) : (
            <FormAlert
              type="error"
              message="PayPal is not configured yet (missing NEXT_PUBLIC_PAYPAL_CLIENT_ID)."
            />
          ))}
      </form>
    </div>
  );
}
