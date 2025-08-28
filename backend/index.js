// ESM
import Fastify from 'fastify';

import routes from './src/routes/registerRoutes.js';

/**
 * @type {import('fastify').FastifyInstance} Instance of Fastify
 */
const fastify = Fastify({
  logger: true
});

fastify.register(routes);

fastify.listen({ port: process.env.PORT }, function (err, _address) {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
  // Server is now listening on ${_address}
});
