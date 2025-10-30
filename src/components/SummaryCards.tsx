import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { TransactionSummary } from '@/types/transaction';

interface SummaryCardsProps {
  summary: TransactionSummary;
}

export const SummaryCards = ({ summary }: SummaryCardsProps) => {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="bg-balance-light border-balance/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Balance</p>
              <h3 className="text-3xl font-bold text-balance mt-2">
                ${summary.balance.toFixed(2)}
              </h3>
            </div>
            <Wallet className="h-10 w-10 text-balance opacity-70" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-income-light border-income/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Income</p>
              <h3 className="text-3xl font-bold text-income mt-2">
                ${summary.totalIncome.toFixed(2)}
              </h3>
            </div>
            <ArrowUpCircle className="h-10 w-10 text-income opacity-70" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-expense-light border-expense/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Expenses</p>
              <h3 className="text-3xl font-bold text-expense mt-2">
                ${summary.totalExpenses.toFixed(2)}
              </h3>
            </div>
            <ArrowDownCircle className="h-10 w-10 text-expense opacity-70" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
