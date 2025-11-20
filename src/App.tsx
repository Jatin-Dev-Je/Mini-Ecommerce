import React from 'react';

import { AppRoutes } from './router';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ErrorBoundary from './components/common/ErrorBoundary';

const App: React.FC = () => {
  return (
    <div className="app-shell" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <ErrorBoundary>
        <main style={{ flex: 1, padding: '1rem', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
          <AppRoutes />
        </main>
      </ErrorBoundary>
      <Footer />
    </div>
  );
};

export default App;
