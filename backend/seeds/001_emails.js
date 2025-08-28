/** @param { import('knex').Knex } knex */
export async function seed(knex) {
  if (
    (process.env.NODE_ENV || 'development') !== 'development' &&
    !process.env.FORCE_SEED
  ) {
    // eslint-disable-next-line no-console
    console.log(
      '[seed] Skipping (NODE_ENV != development). Set FORCE_SEED=true to override.'
    );
    return;
  }

  await knex('emails').del();
  await knex('email_generation_logs').del();

  const base = new Date('2025-08-01T12:00:00Z');
  const at = (mins) => new Date(base.getTime() + mins * 60_000).toISOString();

  // Insert sample emails
  const emailRows = [
    {
      recipient: 'alex@example.com',
      cc: '',
      bcc: '',
      subject: 'Welcome to Instantly!',
      body: 'Hey Alex,\n\nThanks for trying the demo.\n\n—Team',
      status: 'saved',
      created_at: at(0)
    },
    {
      recipient: 'sales@acme.com',
      cc: 'ops@acme.com',
      bcc: '',
      subject: 'Quick intro to our tool',
      body: 'Hi Acme team,\nWe streamline outreach with AI.\n—Team',
      status: 'draft',
      created_at: at(5)
    },
    {
      recipient: 'jane@contoso.com',
      cc: '',
      bcc: '',
      subject: 'Following up on Tuesday’s demo',
      body: 'Hi Jane,\nJust checking in after our demo.\n—Team',
      status: 'saved',
      created_at: at(10)
    }
  ];

  const insertedEmails = await knex('emails').insert(emailRows).returning('id');

  const logRows = insertedEmails.map((email, index) => ({
    email_id: email.id,
    assistant_type: index === 0 ? null : index === 1 ? 'sales' : 'followup',
    router_prompt:
      index === 0
        ? null
        : index === 1
          ? 'Introduce our product to Acme'
          : 'Polite follow-up after demo',
    created_at: at(0),
    updated_at: at(0)
  }));

  await knex('email_generation_logs').insert(logRows);

  // eslint-disable-next-line no-console
  console.log(
    `[seed] Inserted ${emailRows.length} emails and ${logRows.length} email generation logs`
  );
}
