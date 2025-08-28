import { buildApp } from './app.js';

const start = async () => {
  const app = await buildApp();

  try {
    await app.ready();
  } catch (err) {
    app.log.error({ err }, 'app failed during ready()');
    process.exit(1);
  }

  try {
    await app.listen({ host: '0.0.0.0', port: Number(app.config.PORT) });
    app.log.info({ port: app.config.PORT }, 'server listening');
  } catch (err) {
    app.log.error({ err }, 'app.listen failed');
    process.exit(1);
  }

  const close = async (signal) => {
    try {
      app.log.info({ signal }, 'shutting down');
      await app.close();
      process.exit(0);
    } catch (err) {
      app.log.error({ err }, 'error during shutdown');
      process.exit(1);
    }
  };

  process.on('SIGINT', () => close('SIGINT'));
  process.on('SIGTERM', () => close('SIGTERM'));
};

start();
