import { z } from 'zod';

import { enums, validationMessages as msg } from '../constants/messages.js';

const idParamSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: msg.id })
});

const baseEmailFields = {
  recipient: z
    .string()
    .min(1, { message: msg.requiredRecipient })
    .email({ message: msg.email }),
  cc: z.string().optional().default(''),
  bcc: z.string().optional().default(''),
  subject: z
    .string()
    .max(280, { message: msg.tooLongSubject })
    .optional()
    .default(''),
  body: z
    .string()
    .max(10000, { message: msg.tooLongBody })
    .optional()
    .default(''),
  status: z
    .enum(enums.STATUS, { errorMap: () => ({ message: msg.status }) })
    .default('draft'),
  assistant_type: z
    .enum(enums.ASSISTANTS, {
      errorMap: () => ({ message: msg.assistantType })
    })
    .optional(),
  router_prompt: z
    .string()
    .min(1, { message: msg.requiredRouterPrompt })
    .optional()
};

export const emailCreateBodySchema = z.object(baseEmailFields);

export const emailResponseSchema = z.object({
  id: z.number(),
  recipient: z.string().email(),
  cc: z.string().nullable().optional(),
  bcc: z.string().nullable().optional(),
  subject: z.string().nullable().optional(),
  body: z.string().nullable().optional(),
  status: z.enum(enums.STATUS),
  created_at: z.string()
});

export const idSchema = idParamSchema;

export const listQuerySchema = z.object({
  limit: z.string().regex(/^\d+$/).transform(Number).optional(),
  offset: z.string().regex(/^\d+$/).transform(Number).optional()
});

export const generateEmailBodySchema = z.object({
  user_prompt: z.string().min(1, { message: 'User prompt is required' })
});

export const generateEmailResponseSchema = z.object({
  status: z.string(),
  data: z.object({
    subject: z.string(),
    body: z.string()
  })
});
