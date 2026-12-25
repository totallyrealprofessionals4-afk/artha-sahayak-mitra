import { z } from "zod";

export const reportSchema = z.object({
  id: z.string().uuid(),
  category: z.enum(["upi", "bank", "scheme", "online", "other"]),
  description: z.string().trim().min(20).max(5000),
  incidentDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .or(z.literal("")),
  amountLost: z.number().finite().min(0).max(100000000).nullable(),
  suspectDetails: z.string().trim().max(500),
  contact: z
    .string()
    .trim()
    .max(200)
    .refine(
      (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^\+?[\d\s()-]{7,20}$/.test(v),
      "Enter an email address or phone number",
    ),
  consent: z.literal(true),
  website: z.string().max(0),
});
export const reportUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "reviewing", "actioned", "closed"]),
  action_notes: z.string().trim().max(5000),
});
export const materialSchema = z.object({
  title: z.string().trim().min(1).max(150),
  description: z.string().trim().max(1000),
  kind: z.enum(["slides", "handout"]),
  language: z.enum(["en", "hi", "bn"]),
  lesson_id: z.string().max(100),
  file_path: z.string().regex(/^[a-f0-9-]{36}\.(pdf|pptx|docx)$/),
  file_name: z.string().min(1).max(200),
  file_size: z
    .number()
    .int()
    .min(1)
    .max(20 * 1024 * 1024),
  published: z.boolean(),
});
export const uploadSchema = z.object({
  extension: z.enum(["pdf", "pptx", "docx"]),
  size: z
    .number()
    .int()
    .min(1)
    .max(20 * 1024 * 1024),
});
export const profileSchema = z.object({
  display_name: z.string().trim().max(100),
  avatar_url: z.string().url().startsWith("https://").max(500).or(z.literal("")),
});
