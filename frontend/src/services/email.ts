import type { Email, EmailCreateInput } from '@/types/email';
import { api } from '@/lib/api';

export interface EmailListResponse {
  status: 'success';
  data: Email[];
}

export interface EmailResponse {
  status: 'success';
  data: Email;
}

export async function listEmails(
  params?: { limit?: number; offset?: number },
  signal?: AbortSignal
) {
  const res = await api.get<{ status: 'success'; data: Email[] }>('/emails', { params, signal });
  return res.data.data;
}

export async function getEmail(id: number, signal?: AbortSignal) {
  const res = await api.get<{ status: 'success'; data: Email }>(`/emails/${id}`, { signal });
  return res.data.data;
}

export async function createEmail(input: EmailCreateInput) {
  const res = await api.post<{ status: 'success'; data: Email }>('/emails', input);
  return res.data.data;
}
