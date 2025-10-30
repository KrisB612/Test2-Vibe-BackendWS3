import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../../src/server';
import prisma from '../../src/lib/prisma';

describe('Health Check Endpoints', () => {
  describe('GET /', () => {
    it('should return ok status', async () => {
      const response = await request(app).get('/');
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ ok: true });
    });
  });

  describe('GET /health', () => {
    it('should return detailed health status', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        status: expect.stringMatching(/^(ok|error)$/),
        timestamp: expect.any(String),
        uptime: expect.any(Number),
        database: {
          status: expect.stringMatching(/^(ok|error)$/),
        },
        memory: {
          heapUsed: expect.any(Number),
          heapTotal: expect.any(Number),
          external: expect.any(Number),
          rss: expect.any(Number),
        },
      });
    });

    it('should report database error when connection fails', async () => {
      // Force database connection error
      await prisma.$disconnect();
      
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        status: 'error',
        database: {
          status: 'error',
          message: expect.any(String),
        },
      });

      // Restore connection for other tests
      await prisma.$connect();
    });

    it('should report correct memory metrics', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      
      const { memory } = response.body;
      expect(memory.heapUsed).toBeLessThan(memory.heapTotal);
      expect(memory.heapUsed).toBeGreaterThan(0);
      expect(memory.rss).toBeGreaterThan(0);
    });
  });

  describe('Health Check Performance', () => {
    it('should respond quickly to health checks', async () => {
      const start = Date.now();
      await request(app).get('/health');
      const duration = Date.now() - start;
      
      expect(duration).toBeLessThan(500); // Should respond within 500ms
    });

    it('should handle concurrent health checks', async () => {
      const requests = Array(10).fill(null).map(() => 
        request(app).get('/health')
      );
      
      const responses = await Promise.all(requests);
      responses.forEach(response => {
        expect(response.status).toBe(200);
        expect(response.body.status).toMatch(/^(ok|error)$/);
      });
    });
  });
});