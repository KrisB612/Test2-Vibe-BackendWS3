import { Request, Response, NextFunction } from 'express';
import prisma from '../lib/prisma';

export interface HealthCheckResponse {
  status: 'ok' | 'error';
  timestamp: string;
  uptime: number;
  database: {
    status: 'ok' | 'error';
    message?: string;
  };
  memory: {
    heapUsed: number;
    heapTotal: number;
    external: number;
    rss: number;
  };
}

export const healthCheck = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Check database connection
    let dbStatus = { status: 'ok' as const };
    try {
      await prisma.$queryRaw`SELECT 1`;
    } catch (error) {
      dbStatus = {
        status: 'error' as const,
        message: error instanceof Error ? error.message : 'Unknown database error'
      };
    }

    // Get memory usage
    const memUsage = process.memoryUsage();

    const healthStatus: HealthCheckResponse = {
      status: dbStatus.status === 'ok' ? 'ok' : 'error',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: dbStatus,
      memory: {
        heapUsed: Math.round(memUsage.heapUsed / 1024 / 1024 * 100) / 100, // MB
        heapTotal: Math.round(memUsage.heapTotal / 1024 / 1024 * 100) / 100, // MB
        external: Math.round(memUsage.external / 1024 / 1024 * 100) / 100, // MB
        rss: Math.round(memUsage.rss / 1024 / 1024 * 100) / 100 // MB
      }
    };

    res.json(healthStatus);
  } catch (error) {
    next(error);
  }
};