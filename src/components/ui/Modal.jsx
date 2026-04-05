import React from 'react';
import { X } from 'lucide-react';
import './ui.css';

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay animate-fade-in" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>
        {title && <h2 style={{ marginBottom: '20px' }}>{title}</h2>}
        {children}
      </div>
    </div>
  );
};
