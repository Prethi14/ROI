// src/components/ui/Button.jsx
import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  className = '',
  ...props 
}) => {
  const baseClasses = 'font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'text-white focus:ring-[#BADFDB] disabled:opacity-50',
    secondary: 'text-white focus:ring-[#FFBDBD] disabled:opacity-50',
    success: 'text-white focus:ring-[#BADFDB] disabled:opacity-50',
    danger: 'text-white focus:ring-[#FFA4A4] disabled:opacity-50'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  const getBackgroundColor = () => {
    switch (variant) {
      case 'primary': return '#BADFDB';
      case 'secondary': return '#FFBDBD';
      case 'success': return '#BADFDB';
      case 'danger': return '#FFA4A4';
      default: return '#BADFDB';
    }
  };

  const getHoverColor = () => {
    switch (variant) {
      case 'primary': return '#a8d5d0';
      case 'secondary': return '#ffabab';
      case 'success': return '#a8d5d0';
      case 'danger': return '#ff8a8a';
      default: return '#a8d5d0';
    }
  };

  const classes = `
    ${baseClasses}
    ${variants[variant]}
    ${sizes[size]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    ${className}
  `;

  return (
    <button
      className={classes}
      onClick={onClick}
      disabled={disabled}
      style={{
        backgroundColor: getBackgroundColor(),
        ...(!disabled && {
          ':hover': { backgroundColor: getHoverColor() }
        })
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.target.style.backgroundColor = getHoverColor();
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.target.style.backgroundColor = getBackgroundColor();
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;