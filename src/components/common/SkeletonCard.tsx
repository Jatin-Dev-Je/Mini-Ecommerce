import React from 'react';

const SkeletonCard: React.FC = () => {
  return (
    <div className="card" aria-hidden="true" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ width: '100%', height: 150, background: 'var(--color-bg-alt)', borderRadius: 'var(--color-radius-sm)' }} />
      <div style={{ height: 12, background: 'var(--color-bg-alt)', marginTop: 12, width: '80%', borderRadius: 4 }} />
      <div style={{ height: 12, background: 'var(--color-bg-alt)', marginTop: 8, width: '60%', borderRadius: 4 }} />
      <div style={{ height: 16, background: 'var(--color-bg-alt)', marginTop: 10, width: '40%', borderRadius: 4 }} />
    </div>
  );
};

export default SkeletonCard;
