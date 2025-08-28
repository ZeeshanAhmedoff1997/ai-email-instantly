import { z } from 'zod';

import { enums, validationMessages as msg } from '../constants/messages.js';

export const emailGenerationLogCreateSchema = z.object({
  email_id: z
    .number()
    .int()
    .positive()
    .required()
    .min(1, { message: msg.requiredEmailId }),
  assistant_type: z
    .enum(enums.ASSISTANTS, { message: msg.assistantType })
    .required(),
  router_prompt: z
    .string()
    .min(1, { message: msg.requiredRouterPrompt })
    .required()
});

export const emailGenerationLogResponseSchema =
  emailGenerationLogCreateSchema.extend({
    id: z.number()
  });
