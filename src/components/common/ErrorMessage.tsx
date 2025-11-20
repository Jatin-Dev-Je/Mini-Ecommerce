import React from 'react';

export const ErrorMessage: React.FC<{ error: string }> = ({ error }) => (
  <div className="error" role="alert">
    {error}
  </div>
);

export default ErrorMessage;
