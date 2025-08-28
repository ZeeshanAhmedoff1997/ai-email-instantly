import knex from 'knex';

/**
 * Trim strings or return empty string
 * @param {string} value
 * @returns {string}
 */
export const trimOrEmpty = (value) =>
  typeof value === 'string' ? value.trim() : '';

/**
 * Trim or nullify the value (for nullable fields)
 * @param {string} value
 * @returns {string | null}
 */
export const trimOrNull = (value) =>
  value === null ? null : typeof value === 'string' ? value.trim() : value;

/**
 * Clamp the value within a range (inclusive)
 * @param {number} n
 * @param {object} options - { min, max }
 * @returns {number}
 */
export const clamp = (n, { min = 0, max = Number.MAX_SAFE_INTEGER } = {}) =>
  Math.min(Math.max(n, min), max);

/**
 * Build row object for insert or update
 * @param {Object} input - Input data from the user
 * @returns {Object}
 */
export const buildRow = (input, isInsert = true) => {
  return {
    recipient: trimOrEmpty(input.recipient),
    cc: trimOrEmpty(input.cc),
    bcc: trimOrEmpty(input.bcc),
    subject: trimOrEmpty(input.subject),
    body: trimOrEmpty(input.body),
    status: input.status ?? 'draft',
    ...(isInsert ? {} : { updated_at: knex.fn.now() })
  };
};
