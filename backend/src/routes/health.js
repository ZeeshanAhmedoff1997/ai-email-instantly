export default async function healthRoutes(fastify) {
  fastify.get('/ping', async (_req, reply) => {
    try {
      const row = await fastify.db.raw('select 1 as ok');
      const dbOk = Array.isArray(row) && (row[0]?.ok === 1 || row[0]?.OK === 1);

      return reply.send({
        status: 'ok',
        db: dbOk ? 'up' : 'down',
        pid: process.pid,
        uptime: process.uptime(),
        env: fastify.config?.NODE_ENV || process.env.NODE_ENV || 'unknown'
      });
    } catch (err) {
      fastify.log.error({ err }, 'ping healthcheck failed');
      return reply.code(503).send({
        status: 'degraded',
        db: 'down',
        pid: process.pid,
        uptime: process.uptime(),
        env: fastify.config?.NODE_ENV || process.env.NODE_ENV || 'unknown'
      });
    }
  });
}
