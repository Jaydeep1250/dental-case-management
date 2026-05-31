import './config/env';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';

import { connectDatabase } from './config/database';
import { env } from './config/env';
import { swaggerSpec } from './config/swagger';
import { errorHandler, notFound } from './middleware/errorHandler';

import authRoutes from './routes/auth.routes';
import caseRoutes from './routes/case.routes';
import dashboardRoutes from './routes/dashboard.routes';

const app = express();

// Security
// Relax helmet CSP for Swagger UI (needs inline scripts + CDN assets)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc:  ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net'],
        styleSrc:   ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net'],
        imgSrc:     ["'self'", 'data:', 'https://cdn.jsdelivr.net'],
        connectSrc: ["'self'"],
      },
    },
  })
);
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true }));

// Rate Limiting
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 100,
  standardHeaders: true, legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' },
});
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 10,
  message: { success: false, message: 'Too many auth attempts. Please try again later.' },
});
app.use(globalLimiter);

// Body Parsing
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Health Check
app.get('/health', (_req, res) => {
  res.json({ success: true, message: 'Server is running', timestamp: new Date().toISOString() });
});

// Swagger UI
// Exposed in development and when ENABLE_DOCS=true in production
if (env.NODE_ENV !== 'production' || process.env.ENABLE_DOCS === 'true') {
  app.use(
    '/api/docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      customSiteTitle: 'DentalLab Pro API',
      swaggerOptions: {
        persistAuthorization: true,
        displayRequestDuration: true,
        filter: true,
        tryItOutEnabled: true,
      },
    })
  );

  // Raw OpenAPI JSON - useful for Postman / Insomnia import
  app.get('/api/docs/json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });

  console.log('Swagger UI   -> http://localhost:' + env.PORT + '/api/docs');
  console.log('OpenAPI JSON -> http://localhost:' + env.PORT + '/api/docs/json');
}

// API Routes
app.use('/api/auth',      authLimiter, authRoutes);
app.use('/api/cases',     caseRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Error Handling
app.use(notFound);
app.use(errorHandler);

// Start + Graceful Shutdown
const startServer = async (): Promise<void> => {
  await connectDatabase();
  const server = app.listen(env.PORT, () => {
    console.log('Server running on port ' + env.PORT + ' in ' + env.NODE_ENV + ' mode');
  });

  const shutdown = (signal: string) => {
    console.log(signal + ' received - shutting down gracefully');
    server.close(() => { console.log('HTTP server closed'); process.exit(0); });
    setTimeout(() => process.exit(1), 10_000);
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT',  () => shutdown('SIGINT'));
};

startServer();

export default app;
