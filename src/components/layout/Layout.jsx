import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import './layout.css';

export const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="layout-container">
      <Sidebar isOpen={isSidebarOpen} close={() => setIsSidebarOpen(false)} />
      
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="modal-overlay" 
          style={{ zIndex: 30 }}
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="layout-main">
        <Header toggleSidebar={() => setIsSidebarOpen(true)} />
        <main className="layout-content">
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
