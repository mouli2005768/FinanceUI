import React, { createContext, useState, useContext, useEffect } from 'react';
import { initialTransactions } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState('viewer'); // 'viewer' | 'admin'
  const [transactions, setTransactions] = useState(initialTransactions);
  const [filters, setFilters] = useState({ type: 'all', search: '', category: 'all' });
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const addTransaction = (transaction) => {
    if (role !== 'admin') return;
    setTransactions(prev => [...prev, { ...transaction, id: Date.now() }]);
  };
  4
  const deleteTransaction = (id) => {
    if (role !== 'admin') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateTransaction = (updatedTransaction) => {
    if (role !== 'admin') return;
    setTransactions(prev =>
      prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t)
    );
  };

  const value = {
    role,
    setRole,
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    filters,
    setFilters,
    theme,
    toggleTheme
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
