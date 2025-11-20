import React from 'react';

export const Loader: React.FC<{ label?: string }> = ({ label = 'Loading...' }) => (
  <div className="loader" role="status" aria-live="polite">{label}</div>
);

export default Loader;
