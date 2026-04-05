import React, { useState } from 'react';
import { TransactionTable } from '../components/transactions/TransactionTable';
import { Filters } from '../components/transactions/Filters';
import { TransactionModal } from '../components/transactions/TransactionModal';

export const Transactions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '32px' }}>
      <Filters onAdd={handleAdd} />
      <TransactionTable onEdit={handleEdit} />
      
      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingTransaction={editingTransaction}
      />
    </div>
  );
};
