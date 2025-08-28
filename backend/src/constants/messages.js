export const validationMessages = {
  id: 'id must be a positive integer',
  email: 'invalid email address',
  requiredRecipient: 'recipient is required',
  tooLongSubject: 'subject is too long',
  tooLongBody: 'body is too long',
  status: 'status must be one of: draft, saved',
  assistantType: 'assistant_type must be one of: sales, followup',
  requiredRouterPrompt: 'router_prompt is required',
  requiredEmailId: 'email_id is required'
};

export const enums = {
  STATUS: ['draft', 'saved'],
  ASSISTANTS: ['sales', 'followup']
};
