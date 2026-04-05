import React from 'react';
import { Card } from '../ui/Card';
import { useAppContext } from '../../context/AppContext';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import './dashboard.css';

export const BalanceChart = () => {
  const { transactions } = useAppContext();
  
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  let runningBalance = 0;
  const data = sorted.map(t => {
    runningBalance += t.type === 'income' ? t.amount : -t.amount;
    return {
      date: new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      balance: runningBalance
    };
  });

  return (
    <Card>
      <h3 style={{ margin: 0 }}>Balance Trend</h3>
      <div className="chart-container">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: 'var(--text-secondary)'}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-secondary)'}} tickFormatter={v => `₹${v}`} dx={-10} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                formatter={(value) => [`₹${value}`, 'Balance']}
              />
              <Line type="monotone" dataKey="balance" stroke="var(--primary)" strokeWidth={3} dot={{r: 4, fill: 'var(--primary)', strokeWidth: 2}} activeDot={{r: 6}} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ height: '100%', display: 'flex', alignItems:'center', justifyContent:'center', color: 'var(--text-secondary)'}}>
            Not Yet Transactions
            
          </div>
        )}
      </div>
    </Card>
  );
};
