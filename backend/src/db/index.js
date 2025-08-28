import knexFactory from 'knex';

import config from '../../knexfile.js';

const env = process.env.NODE_ENV ?? 'development';

if (!globalThis.__knex) {
  globalThis.__knex = knexFactory(config[env]);
}

const knex = globalThis.__knex;

export default knex;
