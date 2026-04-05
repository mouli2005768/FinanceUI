import React from 'react';
import { Card } from '../ui/Card';
import { useAppContext } from '../../context/AppContext';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import './dashboard.css';

export const SummaryCards = () => {
  const { transactions } = useAppContext();
  
  const income = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = income - expenses;

  return (
    <div className="dashboard-grid">
      <Card className="summary-card">
        <div className="summary-icon" style={{ backgroundColor: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)' }}>
          <Wallet size={28} />
        </div>
        <div>
          <p className="summary-label">Total Balance</p>
          <h3 className="summary-value">₹{balance.toLocaleString()}</h3>
        </div>
      </Card>
      
      <Card className="summary-card">
        <div className="summary-icon" style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--success)' }}>
          <TrendingUp size={28} />
        </div>
        <div>
          <p className="summary-label">Income</p>
          <h3 className="summary-value" style={{ color: 'var(--success)' }}>₹{income.toLocaleString()}</h3>
        </div>
      </Card>
      
      <Card className="summary-card">
        <div className="summary-icon" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }}>
          <TrendingDown size={28} />
        </div>
        <div>
          <p className="summary-label">Expenses</p>
          <h3 className="summary-value" style={{ color: 'var(--danger)' }}>₹{expenses.toLocaleString()}</h3>
        </div>
      </Card>
    </div>
  );
};
