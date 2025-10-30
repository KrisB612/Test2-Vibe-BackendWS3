import { beforeAll, afterAll } from 'vitest';
import { app } from '../src/server';
import prisma from '../src/lib/prisma';

// Ensure we're using the test database
process.env.DATABASE_URL = 'file:./test.db';
process.env.NODE_ENV = 'test';

let server: any;

beforeAll(async () => {
  // Reset database before all tests
  await prisma.$connect();
  await prisma.$executeRaw`DELETE FROM Transaction`;
  
  // Start server on a random port
  const port = Math.floor(Math.random() * (65535 - 1024) + 1024);
  server = app.listen(port);
  process.env.TEST_PORT = port.toString();
});

afterAll(async () => {
  await prisma.$disconnect();
  server?.close();
});