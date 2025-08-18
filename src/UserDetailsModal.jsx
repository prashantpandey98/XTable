import React, { useState } from 'react';
import Modal from './components/Modal';
import './UserDetailsModal.css';

const UserDetailsModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="user-details-container">
      <div className="header">
        <h1>User Details Modal</h1>
      </div>
      <button 
        className="open-form-btn" 
        onClick={() => setIsModalOpen(true)}
      >
        Open Form
      </button>

      {isModalOpen && (
        <Modal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default UserDetailsModal;