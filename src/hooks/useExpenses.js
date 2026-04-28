import { useState, useEffect, useCallback } from 'react';
import { SAMPLE_EXPENSES } from '../data/constants';

const STORAGE_KEY = 'spendly_expenses';

// Load from localStorage, fall back to sample data on first load
const loadExpenses = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    // First time — seed with sample data
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_EXPENSES));
    return SAMPLE_EXPENSES;
  } catch {
    return SAMPLE_EXPENSES;
  }
};

export const useExpenses = () => {
  const [expenses, setExpenses] = useState(loadExpenses);

  // Persist to localStorage whenever expenses change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (e) {
      console.error('Failed to save expenses:', e);
    }
  }, [expenses]);

  const addExpense = useCallback((expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
    };
    setExpenses(prev => [newExpense, ...prev]);
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  }, []);

  const updateExpense = useCallback((id, updated) => {
    setExpenses(prev =>
      prev.map(e => (e.id === id ? { ...e, ...updated } : e))
    );
  }, []);

  // Filter expenses by month/year
  const getExpensesByMonth = useCallback((year, month) => {
    return expenses.filter(e => {
      const d = new Date(e.date);
      return d.getFullYear() === year && d.getMonth() === month;
    });
  }, [expenses]);

  // Get total for a given set of expenses
  const getTotal = useCallback((list) => {
    return list.reduce((sum, e) => sum + Number(e.amount), 0);
  }, []);

  // Get category breakdown for a given set of expenses
  const getCategoryBreakdown = useCallback((list) => {
    const map = {};
    list.forEach(e => {
      map[e.category] = (map[e.category] || 0) + Number(e.amount);
    });
    return map;
  }, []);

  // Get daily spending for a month (for bar chart)
  const getDailyBreakdown = useCallback((list) => {
    const map = {};
    list.forEach(e => {
      const day = new Date(e.date).getDate();
      map[day] = (map[day] || 0) + Number(e.amount);
    });
    return map;
  }, []);

  return {
    expenses,
    addExpense,
    deleteExpense,
    updateExpense,
    getExpensesByMonth,
    getTotal,
    getCategoryBreakdown,
    getDailyBreakdown,
  };
};
