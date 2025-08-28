export type EmailStatus = 'draft' | 'saved';

export interface Email {
  id: number;
  recipient: string;
  cc?: string | null;
  bcc?: string | null;
  subject?: string | null;
  body?: string | null;
  status: EmailStatus;
  created_at: string;
  updated_at?: string | null;
}

export interface EmailCreateInput {
  recipient: string;
  cc?: string;
  bcc?: string;
  subject?: string;
  body?: string;
  status?: EmailStatus;
}
