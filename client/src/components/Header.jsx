// src/components/Header.jsx
import React from 'react';

const Header = () => {
  return (
    <div className="text-center mb-8">
      <h1 className="text-3xl font-bold mb-2" style={{ color: '#2a716c' }}>
        ROI Calculator: Manual vs Automated Invoicing
      </h1>
      <p className="text-lg" style={{ color: '#666' }}>
        Visualize savings instantly and make data-driven decisions
      </p>
    </div>
  );
};

export default Header;