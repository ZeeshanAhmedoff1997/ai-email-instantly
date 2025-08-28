import fp from 'fastify-plugin';

import knex from '../db/index.js';

export default fp(async function dbPlugin(app) {
  app.decorate('db', knex);

  app.addHook('onReady', async () => {
    await app.db.raw('select 1 as ok');
  });

  app.addHook('onClose', async () => {
    await app.db.destroy();
  });
});
