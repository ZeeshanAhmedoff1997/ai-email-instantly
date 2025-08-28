import fastifyEnv from '@fastify/env';
import fp from 'fastify-plugin';

const schema = {
  type: 'object',
  required: ['PORT', 'DATABASE_FILE'],
  properties: {
    NODE_ENV: { type: 'string', default: 'development' },
    LOG_LEVEL: { type: 'string', default: 'info' },
    PORT: { type: 'string', default: '3001' },
    DATABASE_FILE: { type: 'string', default: './dev.sqlite3' },
    CORS_ORIGIN: { type: 'string', default: 'http://localhost:3000' }
  }
};

export default fp(async function envPlugin(app) {
  await app.register(fastifyEnv, {
    schema,
    dotenv: true,
    confKey: 'config'
  });
});
