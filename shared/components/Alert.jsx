import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';

const alertStyles = {
  success: {
    backgroundColor: '#10b981',
    color: 'white',
    boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.3)',
  },
  error: {
    backgroundColor: '#ef4444',
    color: 'white',
    boxShadow: '0 4px 6px -1px rgba(239, 68, 68, 0.3)',
  },
  warning: {
    backgroundColor: '#f59e0b',
    color: 'white',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  },
  info: {
    backgroundColor: '#3b82f6',
    color: 'white',
    boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)',
  },
};

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

export const Alert = ({
  children,
  variant = 'info',
  dismissible = false,
  onDismiss,
  style = {},
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const Icon = iconMap[variant];

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  const combinedStyle = {
    display: 'flex',
    alignItems: 'flex-start',
    padding: '16px',
    borderRadius: '8px',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    ...alertStyles[variant],
    ...style,
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          style={combinedStyle}
          {...props}
        >
          <Icon size={20} style={{ flexShrink: 0, marginRight: '12px', marginTop: '2px' }} />
          <div style={{ flex: 1 }}>{children}</div>
          {dismissible && (
            <button
              onClick={handleDismiss}
              style={{
                marginLeft: '12px',
                flexShrink: 0,
                background: 'none',
                border: 'none',
                color: 'inherit',
                cursor: 'pointer',
                opacity: 0.75,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => e.target.style.opacity = '1'}
              onMouseLeave={(e) => e.target.style.opacity = '0.75'}
            >
              <X size={16} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const Toast = ({
  title,
  description,
  variant = 'info',
  duration = 5000,
  onDismiss,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  React.useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onDismiss?.();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onDismiss]);

  const toastStyles = {
    success: {
      backgroundColor: '#f0fdf4',
      borderColor: '#bbf7d0',
      color: '#166534',
    },
    error: {
      backgroundColor: '#fef2f2',
      borderColor: '#fecaca',
      color: '#991b1b',
    },
    warning: {
      backgroundColor: '#fffbeb',
      borderColor: '#fed7aa',
      color: '#92400e',
    },
    info: {
      backgroundColor: '#eff6ff',
      borderColor: '#bfdbfe',
      color: '#1e40af',
    },
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          style={{
            position: 'fixed',
            top: '16px',
            right: '16px',
            zIndex: 50,
            maxWidth: '384px',
          }}
        >
          <div style={{
            padding: '16px',
            borderRadius: '8px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            border: '1px solid',
            ...toastStyles[variant]
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              {React.createElement(iconMap[variant], { size: 20, style: { marginRight: '12px', flexShrink: 0 } })}
              <div>
                {title && <h4 style={{ fontWeight: '600', marginBottom: '4px' }}>{title}</h4>}
                {description && <p style={{ fontSize: '14px', opacity: 0.9 }}>{description}</p>}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};