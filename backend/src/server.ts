import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import prisma from './lib/prisma';
import transactions from './routes/transactions';
import errorHandler from './middleware/errorHandler';
import { healthCheck } from './middleware/healthCheck';

dotenv.config();

export const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 4000;

// Middleware
app.use(morgan('dev'));
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

// Health check endpoints
app.get('/', (req, res) => res.json({ ok: true }));
app.get('/health', healthCheck);

// API routes
app.use('/api/transactions', transactions);

// Error handler
app.use(errorHandler);

// Startup checks
async function startServer() {
  try {
    // Test database connection
    await prisma.$connect();
    console.log('✓ Database connection successful');

    // Start the server
    app.listen(port, () => {
      const serverUrl = `http://localhost:${port}`;
      console.log(`
Server Status:
✓ Backend listening on ${serverUrl}
✓ Health check available at ${serverUrl}/health
✓ API endpoint at ${serverUrl}/api/transactions
✓ CORS enabled for ${process.env.FRONTEND_ORIGIN || 'http://localhost:5173'}
✓ Environment: ${process.env.NODE_ENV || 'development'}
      `);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Handle cleanup
process.on('SIGTERM', async () => {
  console.log('SIGTERM signal received. Closing HTTP server...');
  await prisma.$disconnect();
  process.exit(0);
});

startServer().catch(console.error);
