import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ReceiptText, Wallet } from 'lucide-react';
import './layout.css';

export const Sidebar = ({ isOpen, close }) => {
  return (
    <aside className={`layout-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="logo">
        <Wallet size={28} />
        <span>FinDash</span>
      </div>
      <nav>
        <NavLink 
          to="/" 
          onClick={close}
          className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        <NavLink 
          to="/transactions" 
          onClick={close}
          className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <ReceiptText size={20} />
          Transactions
        </NavLink>
      </nav>
    </aside>
  );
};
