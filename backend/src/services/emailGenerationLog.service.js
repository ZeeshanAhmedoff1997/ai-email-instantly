const TABLE = 'email_generation_logs';

/**
 * @param {object} knex
 * @param {object} input - The log input
 * @returns {Promise<object>}
 */
export async function createEmailGenerationLog(knex, input) {
  const row = {
    email_id: input.email_id,
    assistant_type: input.assistant_type ?? null,
    router_prompt: input.router_prompt ?? null
  };

  const [id] = await knex(TABLE).insert(row);
  return knex(TABLE).where({ id }).first();
}
