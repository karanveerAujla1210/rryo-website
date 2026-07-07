import express, { Express, Request, Response, NextFunction } from 'express';
import 'express-async-errors';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import logger from '@config/logger';
import authRoutes from '@routes/auth.routes';
import customerRoutes from '@routes/customer.routes';
import loanRoutes from '@routes/loan.routes';

dotenv.config();

// Initialize Express and Prisma
const app: Express = express();
const prisma = new PrismaClient();

// Security Middleware
app.use(helmet());

// CORS Configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions));

// Rate Limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Body Parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Request Logging
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info({
      method: req.method,
      path: req.path,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
    });
  });
  next();
});

// Health Check Route
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// API Routes
const API_PREFIX = process.env.API_PREFIX || '/api';
const API_VERSION = process.env.API_VERSION || '1';

app.use(`${API_PREFIX}/v${API_VERSION}/auth`, authRoutes);
app.use(`${API_PREFIX}/v${API_VERSION}/customers`, customerRoutes);
app.use(`${API_PREFIX}/v${API_VERSION}/loans`, loanRoutes);

// API Documentation route
app.get(`${API_PREFIX}`, (req: Request, res: Response) => {
  res.json({
    name: 'RRYO Lending Platform API',
    version: API_VERSION,
    message: 'Welcome to RRYO Technologies API',
    endpoints: {
      auth: `${API_PREFIX}/v${API_VERSION}/auth`,
      customers: `${API_PREFIX}/v${API_VERSION}/customers`,
      loans: `${API_PREFIX}/v${API_VERSION}/loans`,
    },
  });
});

// Global Error Handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error({
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Start Server
const PORT = parseInt(process.env.PORT || '3001');
const HOST = process.env.HOST || 'localhost';

app.listen(PORT, HOST, () => {
  logger.info(`🚀 Server running on http://${HOST}:${PORT}`);
  logger.info(`📝 API available at http://${HOST}:${PORT}${API_PREFIX}`);
  logger.info(`📚 Documentation: http://${HOST}:${PORT}${API_PREFIX}`);
  logger.info(`💚 Health check: http://${HOST}:${PORT}/health`);
});

// Graceful Shutdown
process.on('SIGINT', async () => {
  logger.info('Shutting down gracefully...');
  await prisma.$disconnect();
  process.exit(0);
});

export { app, prisma };
