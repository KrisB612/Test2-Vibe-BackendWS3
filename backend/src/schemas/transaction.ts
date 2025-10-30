import { z } from 'zod';

export const transactionSchema = z.object({
  type: z.union([z.literal('income'), z.literal('expense')]),
  amount: z.number().finite().refine((v) => v >= 0, { message: 'Amount must be >= 0' }),
  category: z.string().min(1),
  description: z.string().optional(),
  date: z.string().refine((s) => !Number.isNaN(Date.parse(s)), { message: 'Invalid date' }),
});

export type TransactionInput = z.infer<typeof transactionSchema>;
