import { z } from 'zod';

export const successResponse = (dataSchema) =>
  z.object({
    status: z.literal('success'),
    data: dataSchema
  });

export const errorResponse = z.object({
  status: z.literal('error'),
  message: z.string()
});
