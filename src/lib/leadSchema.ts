/**
 * Rules for the contact form. The SAME rules run in the browser
 * (instant error messages) and on the server (so nobody can skip them).
 */
import { z } from "zod";
import { services } from "@/content/services";
import { businessTypes } from "@/content/businessTypes";
import { budgetOptions, contactMethods } from "@/content/pricing";

const serviceIds = services.map((s) => s.id) as [string, ...string[]];
const businessTypeIds = businessTypes.map((b) => b.id) as [string, ...string[]];
const budgetValues = budgetOptions.map((b) => b.value) as [string, ...string[]];
const contactValues = contactMethods.map((c) => c.value) as [string, ...string[]];

/**
 * Turns "+91 98765-43210", "098765 43210" or "9876543210" into "9876543210".
 */
export function normalizeIndianPhone(input: string) {
  let d = (input || "").replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
}

export const isValidIndianMobile = (p: string) => /^[6-9]\d{9}$/.test(normalizeIndianPhone(p));

/** Empty strings from the form become `undefined`. */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Please keep this under ${max} characters`)
    .optional()
    .transform((v) => (v ? v : undefined));

const emptyToUndefined = (v: unknown) => (v === "" || v === null ? undefined : v);

export const leadSchema = z
  .object({
    name: z
      .string({ required_error: "Please enter your name" })
      .trim()
      .min(2, "Please enter your name")
      .max(80, "Name is too long"),
    phone: z
      .string({ required_error: "Please enter your mobile number" })
      .trim()
      .refine(isValidIndianMobile, "Please enter a valid 10-digit mobile number")
      .transform(normalizeIndianPhone),
    email: z.preprocess(
      emptyToUndefined,
      z.string().trim().toLowerCase().max(120).email("Please check your email address").optional(),
    ),
    businessName: optionalText(120),
    businessType: z.preprocess(emptyToUndefined, z.enum(businessTypeIds).optional()),
    services: z.array(z.enum(serviceIds)).max(services.length).default([]),
    budget: z.preprocess(emptyToUndefined, z.enum(budgetValues).optional()),
    preferredContact: z.enum(contactValues).default("whatsapp"),
    message: optionalText(2000),
    /** Which page the form was sent from, e.g. "/pricing" */
    sourcePage: optionalText(200),
    /** Which form: full contact form, short home form, calculator quote, chat */
    formType: z.enum(["full", "quick", "calculator", "chat"]).default("full"),
  })
  .superRefine((v, ctx) => {
    if (v.preferredContact === "email" && !v.email) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Please add your email so we can reply by email" });
    }
  });

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;

/** Field name -> first error message */
export function fieldErrors(err: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/** Hidden anti-spam fields (not part of the lead). */
export const HONEYPOT_FIELD = "company_website";
export const STARTED_AT_FIELD = "startedAt";
