import { api } from '@/lib/api';

export interface GenerateEmailRequest {
  user_prompt: string;
}

export interface GenerateEmailResponse {
  status: 'success';
  data: {
    subject: string;
    body: string;
    assistant_type: 'sales' | 'followup';
  };
}

export async function generateEmail(user_prompt: string) {
  const res = await api.post<{
    status: 'success';
    data: { subject: string; body: string; assistant_type: 'sales' | 'followup' };
  }>('/generate-email', { user_prompt });
  return res.data.data;
}
