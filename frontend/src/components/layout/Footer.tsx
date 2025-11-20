import React from 'react';

const Footer: React.FC = () => (
  <footer style={{ borderTop: '1px solid #ddd', padding: '0.75rem 1rem', fontSize: 12, textAlign: 'center' }}>
    <span>&copy; {new Date().getFullYear()} Mini E‑Commerce</span>
  </footer>
);

export default Footer;
