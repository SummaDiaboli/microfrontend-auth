import React from 'react';
import { motion } from 'framer-motion';

const skeletonStyle = {
  animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  backgroundColor: '#e5e7eb',
  borderRadius: '6px',
};

// Add keyframes for pulse animation
const styleSheet = document.styleSheets[0];
if (!Array.from(styleSheet.cssRules).some(rule => rule.name === 'pulse')) {
  styleSheet.insertRule(`
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `, styleSheet.cssRules.length);
}

export const Skeleton = ({ style = {}, ...props }) => (
  <div
    style={{ ...skeletonStyle, ...style }}
    {...props}
  />
);

export const CardSkeleton = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      border: '1px solid #e5e7eb',
    }}
  >
    <Skeleton style={{ height: '128px', width: '100%', marginBottom: '16px', borderRadius: '8px' }} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Skeleton style={{ height: '16px', width: '75%' }} />
      <Skeleton style={{ height: '16px', width: '50%' }} />
      <Skeleton style={{ height: '16px', width: '83%' }} />
    </div>
    <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #f3f4f6' }}>
      <Skeleton style={{ height: '32px', width: '96px', borderRadius: '8px' }} />
    </div>
  </motion.div>
);

export const ProfileSkeleton = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      overflow: 'hidden',
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column', md: { flexDirection: 'row' } }}>
      <div style={{
        flexShrink: 0,
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderBottom: '1px solid #e5e7eb',
        backgroundColor: '#f9fafb',
        '@media (min-width: 768px)': {
          borderBottom: 'none',
          borderRight: '1px solid #e5e7eb',
        },
      }}>
        <Skeleton style={{ height: '144px', width: '144px', borderRadius: '50%', marginBottom: '24px' }} />
        <Skeleton style={{ height: '32px', width: '128px', marginBottom: '8px' }} />
        <Skeleton style={{ height: '16px', width: '96px', marginBottom: '16px' }} />
        <Skeleton style={{ height: '40px', width: '128px', borderRadius: '8px' }} />
      </div>
      <div style={{ padding: '32px', flex: 1 }}>
        <Skeleton style={{ height: '24px', width: '192px', marginBottom: '8px' }} />
        <Skeleton style={{ height: '40px', width: '256px', marginBottom: '24px' }} />
        <Skeleton style={{ height: '24px', width: '128px', marginBottom: '16px' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[...Array(5)].map((_, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Skeleton style={{ height: '24px', width: '24px', borderRadius: '4px' }} />
              <div style={{ flex: 1 }}>
                <Skeleton style={{ height: '16px', width: '192px', marginBottom: '4px' }} />
                <Skeleton style={{ height: '12px', width: '96px' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);