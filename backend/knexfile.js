import 'dotenv/config';

const common = {
  client: 'sqlite3',
  useNullAsDefault: true,
  pool: {
    afterCreate: (conn, done) => {
      conn.run('PRAGMA journal_mode = WAL;');
      conn.run('PRAGMA synchronous = NORMAL;');
      conn.run('PRAGMA foreign_keys = ON;');
      done(null, conn);
    }
  },
  migrations: {
    tableName: '_knex_migrations',
    directory: './migrations',
    extension: 'js'
  },
  seeds: {
    directory: './seeds',
    extension: 'js'
  }
};

const file = process.env.DATABASE_FILE || './dev.sqlite3';

export default {
  development: {
    ...common,
    connection: { filename: file }
  },
  test: {
    ...common,
    connection: { filename: ':memory:' }
  },
  production: {
    ...common,
    connection: { filename: file }
  }
};
