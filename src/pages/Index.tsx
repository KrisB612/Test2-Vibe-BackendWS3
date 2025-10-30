import { useState, useMemo, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { isWithinInterval, startOfDay, endOfDay } from 'date-fns';
import { Transaction, TransactionSummary } from '@/types/transaction';
import { loadTransactions, saveTransactions, exportToCSV } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { LanguageToggle } from '@/components/LanguageToggle';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { SummaryCards } from '@/components/SummaryCards';
import { TransactionForm } from '@/components/TransactionForm';
import { TransactionList } from '@/components/TransactionList';
import { MonthlyChart } from '@/components/MonthlyChart';
import { FilterBar } from '@/components/FilterBar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { toast } from 'sonner';

const Index = () => {
  const { t } = useTranslation();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>();
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    setTransactions(loadTransactions());
  }, []);

  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions];

    if (dateRange.from && dateRange.to) {
      filtered = filtered.filter(t => {
        const transactionDate = new Date(t.date);
        return isWithinInterval(transactionDate, {
          start: startOfDay(dateRange.from!),
          end: endOfDay(dateRange.to!),
        });
      });
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(t => t.category === categoryFilter);
    }

    return filtered.sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [transactions, dateRange, categoryFilter]);

  const summary: TransactionSummary = useMemo(() => {
    const totalIncome = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
    };
  }, [filteredTransactions]);

  const handleAddTransaction = (data: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTransaction: Transaction = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    const updated = [...transactions, newTransaction];
    setTransactions(updated);
    saveTransactions(updated);
    setIsDialogOpen(false);
    toast.success('Transaction added successfully');
  };

  const handleUpdateTransaction = (data: Omit<Transaction, 'id' | 'createdAt'>) => {
    if (!editingTransaction) return;

    const updated = transactions.map(t =>
      t.id === editingTransaction.id
        ? { ...t, ...data }
        : t
    );

    setTransactions(updated);
    saveTransactions(updated);
    setIsDialogOpen(false);
    setEditingTransaction(undefined);
    toast.success('Transaction updated successfully');
  };

  const handleDeleteTransaction = (id: string) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    saveTransactions(updated);
    toast.success('Transaction deleted successfully');
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsDialogOpen(true);
  };

  const handleExport = () => {
    exportToCSV(filteredTransactions);
    toast.success('Exported to CSV successfully');
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setEditingTransaction(undefined);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-7xl mx-auto p-4 md:p-8 space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{t('app.title')}</h1>
            <p className="text-muted-foreground mt-1">{t('app.subtitle')}</p>
          </div>
          <div className="flex gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
              <Plus className="h-5 w-5" />
              <span className="hidden sm:inline">{t('transaction.add')}</span>
            </Button>
          </div>
        </header>

        {/* Summary Cards */}
        <SummaryCards summary={summary} />

        {/* Chart */}
        <MonthlyChart transactions={transactions} currentMonth={new Date()} />

        {/* Filters */}
        <FilterBar
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          category={categoryFilter}
          onCategoryChange={setCategoryFilter}
          onExport={handleExport}
        />

        {/* Transaction List */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
          <TransactionList
            transactions={filteredTransactions}
            onEdit={handleEdit}
            onDelete={handleDeleteTransaction}
          />
        </div>

        {/* Add/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
              </DialogTitle>
            </DialogHeader>
            <TransactionForm
              transaction={editingTransaction}
              onSubmit={editingTransaction ? handleUpdateTransaction : handleAddTransaction}
              onCancel={handleDialogClose}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Index;
