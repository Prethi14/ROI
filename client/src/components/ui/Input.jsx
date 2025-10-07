// src/components/ui/Input.jsx
import React from 'react';

const Input = ({ type = 'text', value, onChange, placeholder, ...props }) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:border-transparent transition-colors"
      style={{
        borderColor: '#BADFDB',
        focusRingColor: '#BADFDB'
      }}
      {...props}
    />
  );
};

export default Input;