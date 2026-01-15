import React from 'react';
import { motion } from 'framer-motion';

const cardStyles = {
  default: {
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  },
  elevated: {
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  },
  outlined: {
    backgroundColor: 'white',
    border: '2px solid #dbeafe',
    boxShadow: 'none',
  },
  glass: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  },
  dark: {
    backgroundColor: '#1f2937',
    border: '1px solid #374151',
    color: '#f9fafb',
  },
};

const sizeStyles = {
  sm: { padding: '16px' },
  md: { padding: '24px' },
  lg: { padding: '32px' },
  xl: { padding: '40px' },
};

export const Card = ({
  children,
  style = {},
  variant = 'default',
  size = 'md',
  hover = false,
  ...props
}) => {
  const MotionDiv = motion.div;
  
  const combinedStyle = {
    borderRadius: '16px',
    transition: 'all 0.3s ease',
    ...cardStyles[variant],
    ...sizeStyles[size],
    ...style,
  };

  const handleHover = (event) => {
    if (hover) {
      event.target.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
      event.target.style.transform = 'translateY(-4px)';
    }
  };

  const handleMouseLeave = (event) => {
    if (hover) {
      Object.assign(event.target.style, cardStyles[variant]);
      event.target.style.transform = 'translateY(0)';
    }
  };

  return (
    <MotionDiv
      style={combinedStyle}
      whileHover={hover ? { scale: 1.02 } : {}}
      onMouseEnter={handleHover}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </MotionDiv>
  );
};

export const CardHeader = ({ children, style = {}, ...props }) => (
  <div style={{ marginBottom: '16px', borderBottom: '1px solid #f3f4f6', paddingBottom: '16px', ...style }} {...props}>
    {children}
  </div>
);

export const CardBody = ({ children, style = {}, ...props }) => (
  <div style={style} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ children, style = {}, ...props }) => (
  <div style={{ marginTop: '16px', borderTop: '1px solid #f3f4f6', paddingTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...style }} {...props}>
    {children}
  </div>
);