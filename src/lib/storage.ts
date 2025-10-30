import { Transaction } from '@/types/transaction';
import { api, TransactionFilters } from './api';

// Types for transaction operations
export type NewTransaction = Omit<Transaction, 'id' | 'createdAt'>;
export type TransactionInput = Omit<Transaction, 'id'>;

const STORAGE_KEY = 'expense-tracker-transactions';
const USE_BACKEND = import.meta.env.VITE_USE_BACKEND === 'true';

// Local storage implementation
const local = {
  async loadTransactions(filters?: TransactionFilters): Promise<Transaction[]> {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      let transactions = data ? JSON.parse(data) : [];
      
      // Apply filters if provided
      if (filters) {
        if (filters.type) {
          transactions = transactions.filter(t => t.type === filters.type);
        }
        if (filters.category) {
          transactions = transactions.filter(t => t.category === filters.category);
        }
        if (filters.from) {
          transactions = transactions.filter(t => t.date >= filters.from);
        }
        if (filters.to) {
          transactions = transactions.filter(t => t.date <= filters.to);
        }
      }

      return transactions;
    } catch (error) {
      console.error('Failed to load transactions:', error);
      return [];
    }
  },

  async saveTransaction(transaction: NewTransaction): Promise<Transaction> {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      const transactions = data ? JSON.parse(data) : [];
      const newTransaction = { 
        ...transaction, 
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString()
      };
      transactions.push(newTransaction);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
      return newTransaction;
    } catch (error) {
      console.error('Failed to save transaction:', error);
      throw error;
    }
  },

  async updateTransaction(id: string, transaction: NewTransaction): Promise<Transaction> {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      const transactions = data ? JSON.parse(data) : [];
      const existingTransaction = transactions.find(t => t.id === id);
      if (!existingTransaction) throw new Error('Transaction not found');
      
      const updatedTransaction = { 
        ...transaction, 
        id,
        createdAt: existingTransaction.createdAt 
      };
      const updated = transactions.map(t => t.id === id ? updatedTransaction : t);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updatedTransaction;
    } catch (error) {
      console.error('Failed to update transaction:', error);
      throw error;
    }
  },

  async deleteTransaction(id: string): Promise<void> {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      const transactions = data ? JSON.parse(data) : [];
      const filtered = transactions.filter(t => t.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete transaction:', error);
      throw error;
    }
  },

  async exportToCSV(filters?: TransactionFilters): Promise<void> {
    const transactions = await this.loadTransactions(filters);
    const headers = ['Date', 'Type', 'Category', 'Description', 'Amount'];
    const rows = transactions.map(t => [
      t.date,
      t.type,
      t.category,
      t.description,
      t.amount.toFixed(2)
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `expense-tracker-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
};

// Export unified interface that switches between local and backend
export const storage = USE_BACKEND ? {
  loadTransactions: api.getTransactions,
  saveTransaction: api.createTransaction,
  updateTransaction: api.updateTransaction,
  deleteTransaction: api.deleteTransaction,
  exportToCSV: api.exportTransactions,
} : local;
