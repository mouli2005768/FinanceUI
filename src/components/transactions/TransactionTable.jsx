import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Edit2, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';

export const TransactionTable = ({ onEdit }) => {
  const { transactions, role, deleteTransaction, filters } = useAppContext();
  
  // Apply filters
  let filtered = [...transactions];
  if (filters.type !== 'all') {
    filtered = filtered.filter(t => t.type === filters.type);
  }
  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(t => t.category === filters.category);
  }
  if (filters.search) {
    const s = filters.search.toLowerCase();
    filtered = filtered.filter(t => 
      t.category.toLowerCase().includes(s) || 
      t.amount.toString().includes(s)
    );
  }
  
  // Sort
  if (filters.sort === 'date-desc') {
    filtered.sort((a,b) => new Date(b.date) - new Date(a.date));
  } else if (filters.sort === 'date-asc') {
    filtered.sort((a,b) => new Date(a.date) - new Date(b.date));
  } else if (filters.sort === 'amount-desc') {
    filtered.sort((a,b) => b.amount - a.amount);
  } else if (filters.sort === 'amount-asc') {
    filtered.sort((a,b) => a.amount - b.amount);
  } else {
    // Default
    filtered.sort((a,b) => new Date(b.date) - new Date(a.date));
  }

  return (
    <div style={{ overflowX: 'auto', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-md)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
        <thead style={{ backgroundColor: 'rgba(249, 250, 251, 0.5)', borderBottom: '1px solid var(--border-color)' }}>
          <tr>
            <th style={{ padding: '16px', color: 'var(--text-secondary)', fontWeight: 600 }}>Date</th>
            <th style={{ padding: '16px', color: 'var(--text-secondary)', fontWeight: 600 }}>Category</th>
            <th style={{ padding: '16px', color: 'var(--text-secondary)', fontWeight: 600 }}>Type</th>
            <th style={{ padding: '16px', color: 'var(--text-secondary)', fontWeight: 600 }}>Amount</th>
            {role === 'admin' && <th style={{ padding: '16px', color: 'var(--text-secondary)', fontWeight: 600, textAlign: 'center' }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? filtered.map((t) => (
            <tr key={t.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'var(--transition)' }} className="table-row-hover">
              <td style={{ padding: '16px', color: 'var(--text-secondary)' }}>{t.date}</td>
              <td style={{ padding: '16px', fontWeight: 500 }}>{t.category}</td>
              <td style={{ padding: '16px' }}>
                <span style={{ 
                  padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600, textTransform: 'capitalize',
                  backgroundColor: t.type === 'income' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: t.type === 'income' ? 'var(--success)' : 'var(--danger)'
                }}>
                  {t.type}
                </span>
              </td>
              <td style={{ padding: '16px', fontWeight: 600 }}>₹{t.amount.toLocaleString()}</td>
              {role === 'admin' && (
                <td style={{ padding: '16px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                  <Button variant="outline" onClick={() => onEdit(t)} style={{ padding: '6px', minWidth: '0' }}><Edit2 size={16} /></Button>
                  <Button variant="danger" onClick={() => deleteTransaction(t.id)} style={{ padding: '6px', minWidth: '0' }}><Trash2 size={16} /></Button>
                </td>
              )}
            </tr>
          )) : (
            <tr>
              <td colSpan={role === 'admin' ? 5 : 4} style={{ padding: '48px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <style>{`
        .table-row-hover:hover {
          background-color: var(--bg-color);
        }
      `}</style>
    </div>
  );
};
