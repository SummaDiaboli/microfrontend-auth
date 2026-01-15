import React from 'react';
import { motion } from 'framer-motion';

const buttonStyles = {
  primary: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)',
  },
  secondary: {
    backgroundColor: '#6b7280',
    color: 'white',
    border: 'none',
    boxShadow: '0 4px 6px -1px rgba(34, 197, 94, 0.3)',
  },
  outline: {
    backgroundColor: 'transparent',
    color: '#3b82f6',
    border: '2px solid #3b82f6',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: '#374151',
    border: 'none',
  },
  danger: {
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
  },
  success: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
  },
};

const sizeStyles = {
  sm: {
    padding: '6px 12px',
    fontSize: '14px',
  },
  md: {
    padding: '8px 16px',
    fontSize: '16px',
  },
  lg: {
    padding: '12px 24px',
    fontSize: '18px',
  },
  xl: {
    padding: '16px 32px',
    fontSize: '20px',
  },
};

export const Button = React.forwardRef(({
  children,
  style = {},
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  onClick,
  ...props
}, ref) => {
  const MotionButton = motion.button;
  
  const combinedStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    borderRadius: '8px',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease-in-out',
    outline: 'none',
    opacity: disabled || loading ? 0.5 : 1,
    ...buttonStyles[variant],
    ...sizeStyles[size],
    ...style,
  };

  const handleHover = (event) => {
    if (!disabled && !loading) {
      if (variant === 'primary') {
        event.target.style.backgroundColor = '#2563eb';
        event.target.style.boxShadow = '0 10px 15px -3px rgba(59, 130, 246, 0.4)';
      } else if (variant === 'secondary') {
        event.target.style.backgroundColor = '#4b5563';
      } else if (variant === 'outline') {
        event.target.style.backgroundColor = '#3b82f6';
        event.target.style.color = 'white';
      } else if (variant === 'ghost') {
        event.target.style.backgroundColor = '#f3f4f6';
      } else if (variant === 'danger') {
        event.target.style.backgroundColor = '#dc2626';
      } else if (variant === 'success') {
        event.target.style.backgroundColor = '#059669';
      }
    }
  };

  const handleMouseLeave = (event) => {
    Object.assign(event.target.style, buttonStyles[variant]);
  };

  return (
    <MotionButton
      ref={ref}
      style={combinedStyle}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      disabled={disabled || loading}
      onClick={loading ? undefined : onClick}
      onMouseEnter={handleHover}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {loading && (
        <svg style={{ animation: 'spin 1s linear infinite', marginRight: '8px', marginLeft: '-4px' }} width="16" height="16" fill="none" viewBox="0 0 24 24">
          <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {icon && !loading && <span style={{ marginRight: '8px' }}>{icon}</span>}
      {children}
    </MotionButton>
  );
});

Button.displayName = 'Button';