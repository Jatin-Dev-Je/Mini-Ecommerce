import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import App from '../../App';
import { store } from '../../store';

describe('App smoke', () => {
  it('renders navbar links', () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    );
    expect(screen.getByText(/Store/i)).toBeDefined();
    expect(screen.getByText(/Cart/i)).toBeDefined();
  });
});
