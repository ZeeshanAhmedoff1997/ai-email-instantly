import {
  listEmailsHandler,
  getEmailHandler,
  createEmailHandler,
  generateEmailPromptHandler
} from '../controllers/email.controller.js';
import {
  listQuerySchema,
  idSchema,
  emailCreateBodySchema,
  emailResponseSchema,
  generateEmailBodySchema,
  generateEmailResponseSchema
} from '../schemas/email.schema.js';
import { successResponse, errorResponse } from '../schemas/response.schema.js';

export default async function emailsRoutes(app) {
  const typedApp = app.withTypeProvider();

  typedApp.route({
    method: 'GET',
    url: '/emails',
    schema: {
      querystring: listQuerySchema,
      response: {
        200: successResponse(emailResponseSchema.array())
      }
    },
    handler: listEmailsHandler
  });

  typedApp.route({
    method: 'POST',
    url: '/generate-email',
    schema: {
      body: generateEmailBodySchema,
      response: {
        200: generateEmailResponseSchema
      }
    },
    handler: generateEmailPromptHandler
  });

  typedApp.route({
    method: 'GET',
    url: '/emails/:id',
    schema: {
      params: idSchema,
      response: {
        200: successResponse(emailResponseSchema),
        404: errorResponse
      }
    },
    handler: getEmailHandler
  });

  typedApp.route({
    method: 'POST',
    url: '/emails',
    schema: {
      body: emailCreateBodySchema,
      response: {
        201: successResponse(emailResponseSchema)
      }
    },
    handler: createEmailHandler
  });
}
