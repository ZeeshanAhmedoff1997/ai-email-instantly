import { z } from 'zod';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const emailFormSchema = z.object({
  recipient: z
    .string()
    .trim()
    .min(1, 'Recipient is required')
    .refine((v) => emailRegex.test(v), 'Enter a valid email'),
  cc: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v === '' ? undefined : v))
    .refine((v) => (v ? emailRegex.test(v) : true), 'Enter a valid email'),
  bcc: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v === '' ? undefined : v))
    .refine((v) => (v ? emailRegex.test(v) : true), 'Enter a valid email'),
  subject: z.string().trim().optional(),
  body: z.string().trim().optional(),
});

export type EmailFormValues = z.infer<typeof emailFormSchema>;
