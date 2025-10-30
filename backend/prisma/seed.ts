import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.transaction.createMany({
    data: [
      {
        type: 'income',
        amount: 3000,
        category: 'Salary',
        description: 'October salary',
        date: new Date().toISOString(),
      },
      {
        type: 'expense',
        amount: 50.5,
        category: 'Groceries',
        description: 'Weekly shopping',
        date: new Date().toISOString(),
      },
    ],
  });

  console.log('Seed data created');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
