export const EMAIL_CLASSIFIER_PROMPT = `You are a prompt classifier. Given a user prompt, determine whether it is related to sales or follow-up. Respond only with the word "sales" or "followup"`;

export const SALES_EMAIL_PROMPT =
  'You are a sales email assistant. Generate concise, professional sales emails under 40 words. Format: Subject line on first line, then email body.';

export const FOLLOW_UP_EMAIL_PROMPT =
  'You are a follow-up email assistant. Generate polite, professional follow-up emails. Format: Subject line on first line, then email body.';
