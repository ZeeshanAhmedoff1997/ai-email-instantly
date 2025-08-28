import sensible from '@fastify/sensible';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import Fastify from 'fastify';
import {
  jsonSchemaTransform,
  validatorCompiler,
  serializerCompiler
} from 'fastify-type-provider-zod';

import dbPlugin from './plugins/db.js';
import envPlugin from './plugins/env.js';
import securityPlugin from './plugins/security.js';
import registerRoutes from './routes/registerRoutes.js';
import { notFoundHandler, errorHandler } from './utils/http.js';
import { buildLogger } from './utils/logger.js';

export const buildApp = async () => {
  const app = Fastify({
    logger: buildLogger({
      level: process.env.LOG_LEVEL || 'info',
      env: process.env.NODE_ENV || 'development'
    }),
    trustProxy: process.env.TRUST_PROXY === 'true',
    ajv: { customOptions: { removeAdditional: true, coerceTypes: true } }
  }).withTypeProvider();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(envPlugin);
  await app.register(sensible);
  await app.register(securityPlugin);
  await app.register(dbPlugin);

  app.register(swagger, {
    openapi: {
      info: {
        title: 'Email API',
        version: '1.0.0',
        description: 'API for managing emails and AI-powered email generation.'
      }
    },
    transform: jsonSchemaTransform
  });

  app.register(swaggerUi, {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'list'
    }
  });

  await app.register(registerRoutes);

  app.setNotFoundHandler(notFoundHandler);
  app.setErrorHandler(errorHandler);

  return app;
};

export default buildApp;
