/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
const EMAIL_STATUS_ENUM = Object.freeze(['draft', 'saved']);

exports.up = async function up(knex) {
  await knex.schema.alterTable('emails', (t) => {
    t.enu('status', EMAIL_STATUS_ENUM).notNullable().defaultTo('draft');
    t.renameColumn('to', 'recipient');
  });

  await knex.schema.alterTable('emails', (t) => {
    t.index(['created_at'], 'emails_created_at_idx');
    t.index(['status'], 'emails_status_idx');
    t.index(['recipient'], 'emails_recipient_idx');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function down(knex) {
  await knex.schema.alterTable('emails', (t) => {
    t.dropIndex(['created_at'], 'emails_created_at_idx');
    t.dropIndex(['status'], 'emails_status_idx');
    t.dropIndex(['recipient'], 'emails_recipient_idx');
  });

  await knex.schema.alterTable('emails', (t) => {
    t.dropColumn('status');
  });
};
