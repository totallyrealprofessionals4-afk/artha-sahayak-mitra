import { z } from "zod";

export const registrationSchema = z.object({
  id: z.string().uuid(),
  sessionId: z.string().uuid(),
  name: z.string().trim().min(1).max(100),
  email: z
    .string()
    .trim()
    .email()
    .max(254)
    .transform((value) => value.toLowerCase()),
  phone: z
    .string()
    .trim()
    .max(20)
    .refine((value) => !value || /^\+?[\d\s()-]{7,20}$/.test(value)),
  consent: z.literal(true),
  website: z.string().max(0),
});
export const workshopSessionSchema = z.object({
  title: z.string().trim().min(1).max(150),
  starts_at: z.string().datetime({ offset: true }),
  venue: z.string().trim().min(1).max(500),
  published: z.boolean(),
});
