import { z } from "zod";
const tri = z.object({
  en: z.string().trim().max(2000),
  hi: z.string().trim().max(2000),
  bn: z.string().trim().max(2000),
});
const triList = z.object({
  en: z.array(z.string().trim().max(300)).max(30),
  hi: z.array(z.string().trim().max(300)).max(30),
  bn: z.array(z.string().trim().max(300)).max(30),
});
export const helpRequestSchema = z.object({
  id: z.string().uuid(),
  firstName: z.string().trim().min(1).max(60),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a phone number"),
  language: z.enum(["en", "hi", "bn"]),
  preferredTime: z.string().trim().max(60),
  schemeId: z.string().max(60),
  consent: z.literal(true),
  website: z.string().max(0),
});
export const applicationStatuses = [
  "not_started",
  "documents_ready",
  "applied",
  "approved",
  "need_help",
] as const;
export const applicationSchema = z.object({
  id: z.string().uuid().optional(),
  scheme_id: z.string().min(1).max(60),
  reference: z.string().trim().max(60),
  status: z.enum(applicationStatuses),
  reminder_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable(),
  note: z.string().trim().max(500),
});
export const schemeSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{2,60}$/),
  emoji: z.string().max(8),
  name: tri,
  short_description: tri,
  eligibility: tri,
  age_min: z.number().int().min(0).max(120).nullable(),
  age_max: z.number().int().min(0).max(120).nullable(),
  gender: z.enum(["any", "female", "male"]),
  residence: z.enum(["wb", "india"]),
  income_criteria: tri,
  category: z.enum([
    "Women",
    "Students and young people",
    "Senior citizens",
    "Health",
    "Insurance",
    "Pension",
    "Banking",
  ]),
  needs_student: z.boolean(),
  needs_widow: z.boolean(),
  needs_bank: z.boolean(),
  documents: triList,
  steps: triList,
  where_to_apply: z
    .array(
      z.object({
        type: z.enum(["portal", "camp", "bank", "office"]),
        label: z.string().trim().min(1).max(120),
        url: z.string().url().startsWith("https://").or(z.literal("")),
      }),
    )
    .max(10),
  cost: z.string().trim().max(100),
  official_url: z.string().url().startsWith("https://").or(z.literal("")),
  last_verified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  active: z.boolean(),
  sort_order: z.number().int().min(0).max(10000),
});
export const helpUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "contacted", "done"]),
});
