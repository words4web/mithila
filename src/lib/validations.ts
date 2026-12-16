import { z } from "zod";

const japanPhoneRegex = /^(?:\+81[-\s]?|0)\d{1,4}[-\s]?\d{1,4}[-\s]?\d{3,4}$/;

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .regex(
      japanPhoneRegex,
      "Enter a valid Japan phone number (e.g. +81 6-6484-0480 or 090-1234-5678)",
    ),
  email: z.string().trim().email("Please enter a valid email address"),
  dateTime: z
    .string()
    .trim()
    .min(1, "Please select a date and time")
    .refine(
      (val) => {
        const ts = new Date(val).getTime();
        return !Number.isNaN(ts) && ts > Date.now();
      },
      { message: "Please select a future date and time" },
    ),
  people: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest is required")
    .max(10, "Maximum 10 guests per online booking"),
  specialRequest: z
    .string()
    .trim()
    .max(300, "Special request must be 300 characters or fewer")
    .optional()
    .default(""),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address"),
  subject: z.string().trim().min(2, "Please enter a subject").max(150),
  message: z
    .string()
    .trim()
    .min(5, "Please enter a message (at least 5 characters)")
    .max(2000),
});

export const takeawayItemSchema = z.object({
  id: z.string().min(1),
  quantity: z.number().int().min(1).max(50),
});

export const takeawaySchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name").max(100),
    phone: z.string().trim().min(6, "Please enter a valid phone number").max(30),
    email: z.string().trim().email("Please enter a valid email address"),
    orderType: z.enum(["pickup", "delivery"]).default("pickup"),
    deliveryAddress: z.string().trim().max(300).optional().default(""),
    pickupTime: z.string().trim().min(1, "Please select a date & time"),
    items: z
      .array(takeawayItemSchema)
      .min(1, "Please add at least one item to your order"),
    paymentMethod: z.enum(["paypal", "counter"]),
    specialInstructions: z.string().trim().max(500).optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.orderType === "delivery" && data.deliveryAddress.length < 10) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["deliveryAddress"],
        message: "Please enter a complete delivery address (min 10 characters)",
      });
    }
  });

export type BookingInput = z.infer<typeof bookingSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type TakeawayInput = z.infer<typeof takeawaySchema>;
