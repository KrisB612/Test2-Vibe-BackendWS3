import { Transaction } from '@/types/transaction';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

// Helper to handle API responses
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || 'Network response was not ok');
  }
  return response.json();
}

export interface TransactionFilters {
  from?: string;
  to?: string;
  category?: string;
  type?: 'income' | 'expense';
}

export const api = {
  async getTransactions(filters: TransactionFilters = {}): Promise<Transaction[]> {
    const params = new URLSearchParams();
    if (filters.from) params.append('from', filters.from);
    if (filters.to) params.append('to', filters.to);
    if (filters.category) params.append('category', filters.category);
    if (filters.type) params.append('type', filters.type);

    const response = await fetch(`${API_URL}/transactions?${params}`);
    return handleResponse<Transaction[]>(response);
  },

  async getTransaction(id: string): Promise<Transaction> {
    const response = await fetch(`${API_URL}/transactions/${id}`);
    return handleResponse<Transaction>(response);
  },

  async createTransaction(data: Omit<Transaction, 'id'>): Promise<Transaction> {
    const response = await fetch(`${API_URL}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<Transaction>(response);
  },

  async updateTransaction(id: string, data: Omit<Transaction, 'id'>): Promise<Transaction> {
    const response = await fetch(`${API_URL}/transactions/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<Transaction>(response);
  },

  async deleteTransaction(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/transactions/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete transaction');
    }
  },

  async exportTransactions(filters: TransactionFilters = {}): Promise<void> {
    const params = new URLSearchParams();
    if (filters.from) params.append('from', filters.from);
    if (filters.to) params.append('to', filters.to);
    if (filters.category) params.append('category', filters.category);
    if (filters.type) params.append('type', filters.type);

    const response = await fetch(`${API_URL}/transactions/export/csv?${params}`);
    if (!response.ok) {
      throw new Error('Failed to export transactions');
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `transactions-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  },
};