export function buildLogger({ level, env }) {
  const isDev = env === 'development';
  return {
    level,
    ...(isDev && {
      transport: {
        target: 'pino-pretty',
        options: {
          translateTime: 'SYS:standard',
          colorize: true,
          singleLine: false
        }
      }
    })
  };
}

export const logInfo = (reqOrApp, msg, meta = {}) =>
  reqOrApp.log?.info(meta, msg);
export const logWarn = (reqOrApp, msg, meta = {}) =>
  reqOrApp.log?.warn(meta, msg);
export const logError = (reqOrApp, msg, meta = {}) =>
  reqOrApp.log?.error(meta, msg);
