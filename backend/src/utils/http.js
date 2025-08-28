export function notFoundHandler(req, reply) {
  reply.code(404).send({ error: 'Not Found', path: req.url });
}

export function errorHandler(app) {
  return (err, _req, reply) => {
    const status = err.statusCode || err.status || 500;
    const payload =
      app.config.NODE_ENV === 'development'
        ? { message: err.message, stack: err.stack }
        : { message: err.message || 'Internal Server Error' };

    if (status >= 500) app.log.error({ err }, 'request errored');
    else app.log.warn({ err }, 'request failed');

    reply.code(status).send(payload);
  };
}
