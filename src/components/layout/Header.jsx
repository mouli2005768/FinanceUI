import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Menu, Moon, Sun } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import './layout.css';

export const Header = ({ toggleSidebar }) => {
  const { role, setRole, theme, toggleTheme } = useAppContext();
  const location = useLocation();
  const title = location.pathname === '/transactions' ? 'Transactions' : 'Dashboard';

  return (
    <header className="layout-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={toggleSidebar}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', color: 'var(--text-primary)' }}
          className="mobile-menu-btn"
        >
          <Menu size={24} />
        </button>
        <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{title}</h2>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Role: </span>
        <select 
          value={role} 
          onChange={(e) => setRole(e.target.value)}
          style={{ 
            padding: '6px 12px', 
            borderRadius: '6px', 
            border: '1px solid var(--border-color)', 
            outline: 'none',
            backgroundColor: 'var(--card-bg)',
            color: 'var(--text-primary)',
            fontFamily: 'inherit',
            cursor: 'pointer'
          }}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
        
        <button
          onClick={toggleTheme}
          style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border-color)',
            borderRadius: '6px',
            padding: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-primary)',
            marginLeft: '8px'
          }}
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>

      <style>{`
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </header>
  );
};
