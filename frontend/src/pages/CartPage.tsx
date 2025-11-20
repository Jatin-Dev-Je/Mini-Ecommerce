import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import type { RootState, AppDispatch } from '../store/index';
import { removeItem, updateQuantity, type CartItem } from '../store/slices/cartSlice';
import { TAX_RATE, MAX_QUANTITY } from '../utils/constants';
import Button from '../components/common/Button';

const CartPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.cart.items as CartItem[]);
  const navigate = useNavigate();

  const grandTotal = items.reduce((total: number, item: CartItem) => total + item.price * item.quantity, 0);
  const tax = grandTotal * TAX_RATE;
  const payable = grandTotal + tax;

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    dispatch(updateQuantity({ id: productId, quantity: newQuantity }));
  };
  
  const decreaseQuantity = (productId: number, currentQuantity: number) => {
    if (currentQuantity > 1) {
      handleQuantityChange(productId, currentQuantity - 1);
    }
  };
  
  const increaseQuantity = (productId: number, currentQuantity: number) => {
    if (currentQuantity < MAX_QUANTITY) {
      handleQuantityChange(productId, currentQuantity + 1);
    }
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">Cart</h1>
      {items.length === 0 && (
        <div className="empty-cart" aria-label="Empty cart">
          <p className="text-dim mb-3">Your cart is empty. Start exploring products!</p>
          <Link to="/" className="button">Browse Products</Link>
        </div>
      )}
      {items.length > 0 && (
        <div className="cart-grid" aria-label="Cart layout">
          <div>
            {items.map((cartItem: CartItem) => (
              <div key={cartItem.id} className="cart-item mb-3" aria-label={`Cart item ${cartItem.title}`}>
                {cartItem.image && (
                  <img src={cartItem.image} alt={cartItem.title} className="cart-item-thumb" />
                )}
                <div style={{ flex: 1 }}>
                  <Link to={`/product/${cartItem.id}`} className="cart-item-title">
                    {cartItem.title}
                  </Link>
                  <div className="text-dim" style={{ fontSize: '0.7rem', marginTop: 4 }}>
                    ${cartItem.price.toFixed(2)} each
                  </div>
                  <div style={{ marginTop: '8px' }}>
                    <div className="qty-stepper" aria-label={`Quantity for ${cartItem.title}`}> 
                      <button 
                        type="button" 
                        aria-label="Decrease quantity" 
                        onClick={() => decreaseQuantity(cartItem.id, cartItem.quantity)} 
                        disabled={cartItem.quantity <= 1}
                      >
                        -
                      </button>
                      <span>{cartItem.quantity}</span>
                      <button 
                        type="button" 
                        aria-label="Increase quantity" 
                        onClick={() => increaseQuantity(cartItem.id, cartItem.quantity)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>
                    ${(cartItem.price * cartItem.quantity).toFixed(2)}
                  </div>
                  <Button 
                    variant="danger" 
                    size="small" 
                    className="mt-2" 
                    onClick={() => dispatch(removeItem(cartItem.id))}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <aside className="summary-box" aria-label="Order summary">
            <h2 style={{ fontSize: '1rem', marginTop: 0 }}>Summary</h2>
            <div className="summary-row"><span>Items</span><span>${grandTotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Est. Tax ({(TAX_RATE * 100).toFixed(0)}%)</span><span>${tax.toFixed(2)}</span></div>
            <div className="summary-total"><span>Total</span><span>${payable.toFixed(2)}</span></div>
            <Button className="mt-4" onClick={() => navigate('/checkout')}>
              Proceed to Checkout
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default CartPage;
