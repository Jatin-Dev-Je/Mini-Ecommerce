import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

import type { RootState } from '../../store';
import ThemeToggle from '../common/ThemeToggle';

const Navbar: React.FC = () => {
  const cartCount = useSelector((state: RootState) =>
    state.cart.items.reduce((total: number, item: { quantity: number }) => total + item.quantity, 0)
  );

  return (
    <header className="navbar" role="banner">
      <div className="navbar-inner container">
        <div className="nav-links" aria-label="Primary navigation">
          <Link to="/" className="nav-brand" aria-label="Home">
            Store
          </Link>
          <Link to="/" className="text-dim">Products</Link>
          <Link to="/cart" className="text-dim">Cart ({cartCount})</Link>
          <Link to="/checkout" className="text-dim">Checkout</Link>
        </div>
        <div className="flex gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
