import { z } from "zod";
import { normalizeGhanaPhone } from "./domain";

export const ghanaPhoneSchema = z
  .string()
  .trim()
  .min(10, "Enter a 10-digit Ghana phone number")
  .max(20, "Phone number is too long")
  .refine((value) => normalizeGhanaPhone(value) !== null, {
    message: "Use a valid Ghana number, for example 024 123 4567",
  });

export const guestOrderSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255).transform((v) => v.toLowerCase()),
  recipientPhone: ghanaPhoneSchema,
  bundleId: z.string().uuid("Choose a valid bundle"),
  idempotencyKey: z.string().uuid("Refresh and try again"),
  trap: z.string().max(200).default(""),
});

export const trackOrderSchema = z.object({
  reference: z.string().trim().toUpperCase().regex(/^KD-[A-Z0-9-]{4,30}$/, "Enter a valid KoraData order reference"),
  recipientPhone: ghanaPhoneSchema,
});

export const supportSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255).transform((v) => v.toLowerCase()),
  phone: z.union([z.literal(""), ghanaPhoneSchema]).default(""),
  subject: z.string().trim().min(3, "Enter a subject").max(150),
  message: z.string().trim().min(10, "Tell us a little more").max(2000),
  orderReference: z.union([z.literal(""), z.string().trim().toUpperCase().regex(/^KD-[A-Z0-9-]{4,30}$/)]).default(""),
  trap: z.string().max(200).default(""),
});

export type GuestOrderInput = z.infer<typeof guestOrderSchema>;
export type TrackOrderInput = z.infer<typeof trackOrderSchema>;
export type SupportInput = z.infer<typeof supportSchema>;
