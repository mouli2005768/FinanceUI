import React from 'react';
import './ui.css';

export const Card = ({ children, className = '' }) => {
  return (
    <div className={`ui-card ${className}`}>
      {children}
    </div>
  );
};
