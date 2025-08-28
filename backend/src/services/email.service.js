import { buildRow, clamp } from '../utils/email.js';

const TABLE = 'emails';
const LIST_COLUMNS = ['id', 'recipient', 'subject', 'status', 'created_at'];

/**
 * List emails with pagination
 * @param {object} knex
 * @param {object} options - { limit, offset }
 * @returns {Promise<array>}
 */
export async function listEmails(knex, { limit = 50, offset = 0 } = {}) {
  const l = clamp(Number(limit) || 50, { min: 1, max: 200 });
  const o = clamp(Number(offset) || 0, { min: 0 });

  return knex(TABLE)
    .select(LIST_COLUMNS)
    .orderBy('created_at', 'desc')
    .limit(l)
    .offset(o);
}

/**
 * Get a single email by ID
 * @param {object} knex
 * @param {number} id
 * @returns {Promise<object | null>}
 */
export async function getEmail(knex, id) {
  return knex(TABLE).where({ id }).first();
}

/**
 * Create a new email entry
 * @param {object} knex
 * @param {object} input
 * @returns {Promise<object>}
 */
export async function createEmail(knex, input) {
  const row = buildRow(input, true);
  const [id] = await knex(TABLE).insert(row);
  return getEmail(knex, id);
}
