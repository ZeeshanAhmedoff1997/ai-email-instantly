export function loadConfig() {
  const env = (name, fallback) =>
    process.env[name] !== undefined ? process.env[name] : fallback;

  return Object.freeze({
    NODE_ENV: env('NODE_ENV', 'development'),
    LOG_LEVEL: env('LOG_LEVEL', 'info'),
    PORT: Number(env('PORT', 3001)),
    TRUST_PROXY: env('TRUST_PROXY', 'true') === 'true',
    CORS_ORIGIN: env('CORS_ORIGIN', 'http://localhost:3000')
  });
}
