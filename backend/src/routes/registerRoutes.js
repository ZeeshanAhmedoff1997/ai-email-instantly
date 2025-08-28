import emailsRoutes from './emails.routes.js';
import healthRoutes from './health.js';

export default async function registerRoutes(app) {
  await app.register(healthRoutes);
  await app.register(emailsRoutes, { prefix: '/api' });
}
