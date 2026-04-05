import React from 'react';
import { SummaryCards } from '../components/dashboard/SummaryCards';
import { BalanceChart } from '../components/dashboard/BalanceChart';
import { CategoryChart } from '../components/dashboard/CategoryChart';
import { InsightsPanel } from '../components/insights/InsightsPanel';

export const Dashboard = () => {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <SummaryCards />
      
      <div className="charts-layout">
        <div className="chart-main">
          <BalanceChart />
        </div>
        <div className="chart-side">
          <CategoryChart />
        </div>
      </div>
      
      <InsightsPanel />

      <style>{`
        .charts-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .charts-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};
