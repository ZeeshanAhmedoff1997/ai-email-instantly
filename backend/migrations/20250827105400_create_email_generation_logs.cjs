/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */

const ASSISTANT_TYPE_ENUM = Object.freeze(['sales', 'followup']);

exports.up = async function (knex) {
  await knex.schema.createTable('email_generation_logs', (table) => {
    table.increments('id').primary();
    table.integer('email_id').unsigned().notNullable();
    table.enu('assistant_type', ASSISTANT_TYPE_ENUM).nullable();
    table.text('router_prompt').nullable();
    table.timestamps(true, true);
  });

  await knex.schema.table('email_generation_logs', (table) => {
    table.foreign('email_id').references('emails.id').onDelete('CASCADE');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTable('email_generation_logs');
};
