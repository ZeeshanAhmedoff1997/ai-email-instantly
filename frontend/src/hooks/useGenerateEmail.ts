'use client';

import { useMutation } from '@tanstack/react-query';
import { generateEmail } from '@/services/ai';

export function useGenerateEmail() {
  return useMutation({
    mutationFn: (userPrompt: string) => generateEmail(userPrompt),
  });
}
