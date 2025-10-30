import express from 'express';
import prisma from '../lib/prisma';
import { transactionSchema } from '../schemas/transaction';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  const { from, to, category, type } = req.query as Record<string, string>;
  const where: any = {};

  if (type) where.type = type;
  if (category) where.category = category;
  if (from || to) {
    where.date = {};
    if (from) where.date.gte = new Date(from as string);
    if (to) where.date.lte = new Date(to as string);
  }

  const transactions = await prisma.transaction.findMany({
    where,
    orderBy: { date: 'desc' },
  });

  res.json(transactions);
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const tx = await prisma.transaction.findUnique({ where: { id } });
  if (!tx) return res.status(404).json({ message: 'Not found' });
  res.json(tx);
}));

router.post('/', asyncHandler(async (req, res) => {
  const parsed = transactionSchema.parse(req.body);
  const created = await prisma.transaction.create({ data: { ...parsed, date: new Date(parsed.date) } });
  res.status(201).json(created);
}));

router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const parsed = transactionSchema.parse(req.body);
  const updated = await prisma.transaction.update({ where: { id }, data: { ...parsed, date: new Date(parsed.date) } });
  res.json(updated);
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  await prisma.transaction.delete({ where: { id } });
  res.status(204).send();
}));

router.get('/export/csv', asyncHandler(async (req, res) => {
  const { from, to, category, type } = req.query as Record<string, string>;
  const where: any = {};
  if (type) where.type = type;
  if (category) where.category = category;
  if (from || to) {
    where.date = {};
    if (from) where.date.gte = new Date(from);
    if (to) where.date.lte = new Date(to);
  }

  const transactions = await prisma.transaction.findMany({ where, orderBy: { date: 'desc' } });

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="transactions.csv"');

  const header = 'id,type,amount,category,description,date,createdAt\n';
  const rows = transactions
    .map((t) => `${t.id},${t.type},${t.amount},${t.category},"${(t.description || '').replace(/"/g, '""')}",${t.date.toISOString()},${t.createdAt.toISOString()}`)
    .join('\n');

  res.send(header + rows);
}));

export default router;
