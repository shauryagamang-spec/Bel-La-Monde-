import { z } from "zod";

export const ENQUIRY_KINDS = ["wedding", "corporate", "contact"] as const;
export type EnquiryKind = (typeof ENQUIRY_KINDS)[number];

// Shared by the client form (validation) and the API route (server re-validation).
// Only name/email/phone are required; everything else is helpful-but-optional so
// the form never blocks a genuine enquiry.
// Every string is length-capped so a bot can't pump megabytes through the form
// into the webhook (the API also rejects oversized bodies before parsing).
export const enquirySchema = z.object({
  kind: z.enum(ENQUIRY_KINDS),
  name: z.string().min(2, "Please enter your name.").max(120),
  email: z.string().email("Enter a valid email address.").max(254),
  phone: z.string().min(7, "Enter a valid phone number.").max(24),
  message: z.string().max(2000).optional(),
  company: z.string().max(160).optional(),
  headcount: z.string().max(32).optional(),
  guestCount: z.string().max(32).optional(),
  dates: z.string().max(80).optional(),
  nights: z.string().max(32).optional(),
  requirements: z.string().max(2000).optional(),
  functions: z.array(z.string().max(80)).max(12).optional(),
  // anti-spam: honeypot must stay empty; _t is the form mount time (time-trap).
  company_website: z.string().max(0).optional(),
  _t: z.number().optional(),
});

export type EnquiryData = z.infer<typeof enquirySchema>;
