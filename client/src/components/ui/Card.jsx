// src/components/ui/Card.jsx
import React from 'react';

const Card = ({ children, className = '' }) => {
  return (
    <div 
      className={`p-6 rounded-lg shadow-lg ${className}`}
      style={{ 
        backgroundColor: 'white',
        border: '1px solid #BADFDB'
      }}
    >
      {children}
    </div>
  );
};

export default Card;