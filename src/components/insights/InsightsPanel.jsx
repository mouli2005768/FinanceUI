import React from 'react';
import { Card } from '../ui/Card';
import { useAppContext } from '../../context/AppContext';
import { Lightbulb, TrendingUp } from 'lucide-react';

export const InsightsPanel = () => {
  const { transactions } = useAppContext();
  
  const expenses = transactions.filter(t => t.type === 'expense');
  const catTotals = {};
  expenses.forEach(t => { catTotals[t.category] = (catTotals[t.category] || 0) + t.amount; });
  
  let highestCat = '';
  let highestAmt = 0;
  for (const [cat, amt] of Object.entries(catTotals)) {
    if (amt > highestAmt) {
      highestAmt = amt;
      highestCat = cat;
    }
  }

  return (
    <Card style={{ marginTop: 'var(--padding-md)', backgroundColor: 'rgba(79, 70, 229, 0.05)', borderColor: 'rgba(79, 70, 229, 0.2)' }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', margin: '0 0 16px 0' }}>
        <Lightbulb size={20} /> Smart Insights
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {highestCat ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '10px', background: 'var(--card-bg)', borderRadius: '50%', color: 'var(--warning)', boxShadow: 'var(--shadow-sm)' }}>
              <TrendingUp size={20} />
            </div>
            <div>
              <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 600, fontSize: '1rem' }}>
                You spent most on "{highestCat}" this month
              </p>
              <p style={{ margin: '4px 0 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Total amount: ₹{highestAmt.toLocaleString()}
              </p>
            </div>
          </div>
        ) : (
           <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Add some expenses to see insights.</p>
        )}
      </div>
    </Card>
  );
};
