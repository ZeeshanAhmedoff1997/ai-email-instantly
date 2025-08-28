'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as emailSvc from '@/services/email';

export function useEmails(params = { limit: 50, offset: 0 }) {
  return useQuery({
    queryKey: ['emails', params],
    queryFn: ({ signal }) => emailSvc.listEmails(params, signal),
    staleTime: 30_000,
  });
}

export function useEmail(id?: number) {
  return useQuery({
    queryKey: ['email', id],
    enabled: !!id,
    queryFn: ({ signal }) => emailSvc.getEmail(id as number, signal),
  });
}

export function useCreateEmail() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: emailSvc.createEmail,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['emails'] });
    },
  });
}
