import * as emailService from '../services/email.service.js';
import {
  classifyPrompt,
  generateEmail
} from '../services/emailGeneration.service.js';
import { logInfo, logWarn } from '../utils/logger.js';

const getDb = (req) => req.server.db;

const sendSuccessResponse = (reply, data, code = 200) => {
  return reply.code(code).send({ status: 'success', data });
};

const handleNotFound = (reply, message) => {
  return reply.code(404).send({ status: 'error', message });
};

const parseId = (id) => {
  const parsedId = Number.parseInt(id, 10);
  return Number.isNaN(parsedId) ? null : parsedId;
};

export async function listEmailsHandler(req, reply) {
  const { limit = 50, offset = 0 } = req.query ?? {};
  const rows = await emailService.listEmails(getDb(req), { limit, offset });
  logInfo(req, 'emails.list', { count: rows.length, limit, offset });
  return sendSuccessResponse(reply, rows);
}

export async function getEmailHandler(req, reply) {
  const id = parseId(req.params.id);
  if (!id) return reply.badRequest('Invalid id');

  const row = await emailService.getEmail(getDb(req), id);
  if (!row) {
    logWarn(req, 'emails.get.not_found', { id });
    return handleNotFound(reply, 'Email not found');
  }

  logInfo(req, 'emails.get', { id });
  return sendSuccessResponse(reply, row);
}

export async function createEmailHandler(req, reply) {
  const created = await emailService.createEmail(getDb(req), req.body);

  reply.header('Location', `/emails/${created.id}`);
  logInfo(req, 'emails.create', { id: created.id });

  return sendSuccessResponse(reply, created, 201);
}

export async function generateEmailPromptHandler(req, reply) {
  const { user_prompt } = req.body;

  const assistantType = await classifyPrompt(user_prompt);

  console.log('assistantType- -----------------', assistantType);
  const emailContent = await generateEmail(user_prompt, assistantType);

  logInfo(req, 'Generated email', { assistantType, user_prompt });

  return reply.send({
    status: 'success',
    data: emailContent
  });
}
