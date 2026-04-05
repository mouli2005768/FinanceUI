import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Input } from '../ui/Input';
import { Search } from 'lucide-react';
import { Button } from '../ui/Button';

export const Filters = ({ onAdd }) => {
  const { filters, setFilters, role } = useAppContext();

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '24px', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', flex: 1 }}>
        <div style={{ position: 'relative', minWidth: '200px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <Input 
            placeholder="Search category or amount..." 
            style={{ paddingLeft: '40px' }}
            value={filters.search || ''}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
          />
        </div>
        <select 
          className="ui-input" 
          style={{ width: 'auto', minWidth: '150px' }}
          value={filters.type || 'all'}
          onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select 
          className="ui-input" 
          style={{ width: 'auto', minWidth: '150px' }}
          value={filters.sort || 'date-desc'}
          onChange={(e) => setFilters(prev => ({ ...prev, sort: e.target.value }))}
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>

      {role === 'admin' && (
        <Button variant="primary" onClick={onAdd}>
          + Add Transaction
        </Button>
      )}
    </div>
  );
};
