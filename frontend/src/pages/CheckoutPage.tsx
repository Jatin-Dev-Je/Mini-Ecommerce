import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import type { RootState, AppDispatch } from '../store';
import { clearCart } from '../store/slices/cartSlice';
import { TAX_RATE, DISCOUNT_RATE, SUCCESS_MESSAGES } from '../utils/constants';
import FormField from '../components/common/FormField';
import Button from '../components/common/Button';

const CheckoutPage: React.FC = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch<AppDispatch>();
  const [orderForm, setOrderForm] = useState({ 
    name: '', 
    email: '', 
    address: '', 
    city: '', 
    zip: '' 
  });
  const [couponCode, setCouponCode] = useState('');
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const grandTotal = cartItems.reduce(
    (total: number, item: { price: number; quantity: number }) => 
      total + item.price * item.quantity, 
    0
  );
  const tax = grandTotal * TAX_RATE;
  const discountRate = couponCode.trim().toUpperCase() === 'SAVE10' ? DISCOUNT_RATE : 0;
  const discount = grandTotal * discountRate;
  const totalPayable = grandTotal + tax - discount;

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setOrderForm({ ...orderForm, [event.target.name]: event.target.value });
  };
  
  const isFormValid = orderForm.name && 
    /.+@.+/.test(orderForm.email) && 
    orderForm.address && 
    orderForm.city && 
    orderForm.zip;

  const handleOrderSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isFormValid) return;
    dispatch(clearCart());
    setIsOrderPlaced(true);
  };

  if (isOrderPlaced) {
    return (
      <div className="container py-4">
        <h1>Checkout</h1>
        <div className="mb-4" role="status">{SUCCESS_MESSAGES.ORDER_PLACED}</div>
        <p className="text-dim">You will receive a confirmation email shortly.</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h1 className="mb-3">Checkout</h1>
      <div className="step-indicator" aria-label="Checkout steps">
        <span>1. Cart</span>
        <span className="active">2. Details</span>
        <span>3. Review</span>
      </div>
      <div className="cart-grid" aria-label="Checkout layout">
        <form onSubmit={handleOrderSubmit} style={{ display: 'grid', gap: '0.9rem' }} aria-label="Checkout form">
          <fieldset style={{ border: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.9rem' }}>
            <legend style={{ fontSize: '0.8rem', fontWeight: 600 }}>Contact</legend>
            <FormField
              label="Name"
              name="name"
              placeholder="Jane Doe"
              value={orderForm.name}
              onChange={handleInputChange}
              isValid={!!orderForm.name}
              required
            />
            <FormField
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={orderForm.email}
              onChange={handleInputChange}
              isValid={/.+@.+/.test(orderForm.email)}
              required
            />
          </fieldset>
          <fieldset style={{ border: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.9rem' }}>
            <legend style={{ fontSize: '0.8rem', fontWeight: 600 }}>Shipping</legend>
            <FormField
              label="Address"
              name="address"
              placeholder="123 Main St"
              value={orderForm.address}
              onChange={handleInputChange}
              isValid={!!orderForm.address}
              required
            />
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <FormField
                label="City"
                name="city"
                placeholder="City"
                value={orderForm.city}
                onChange={handleInputChange}
                isValid={!!orderForm.city}
                width="100%"
                required
              />
              <FormField
                label="ZIP"
                name="zip"
                placeholder="12345"
                value={orderForm.zip}
                onChange={handleInputChange}
                isValid={!!orderForm.zip}
                width="120px"
                required
              />
            </div>
          </fieldset>
          <Button type="submit" disabled={!isFormValid || cartItems.length === 0} className="mt-2">
            Place Order
          </Button>
          {cartItems.length === 0 && <p className="text-dim" role="alert">Add items to place an order.</p>}
        </form>
        <aside className="summary-box" aria-label="Order summary">
          <h2 style={{ fontSize: '1rem', marginTop: 0 }}>Summary</h2>
          {cartItems.length === 0 && <p className="text-dim">No items in cart.</p>}
          {cartItems.map((orderItem: { id: number; title: string; price: number; quantity: number }) => (
            <div key={orderItem.id} className="summary-row">
              <span>{orderItem.title} × {orderItem.quantity}</span>
              <span>${(orderItem.price * orderItem.quantity).toFixed(2)}</span>
            </div>
          ))}
          {cartItems.length > 0 && (
            <>
              <div className="summary-row"><span>Items</span><span>${grandTotal.toFixed(2)}</span></div>
              <div className="summary-row"><span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span><span>${tax.toFixed(2)}</span></div>
              {discountRate > 0 && <div className="summary-row"><span>Discount ({(DISCOUNT_RATE * 100).toFixed(0)}%)</span><span>- ${discount.toFixed(2)}</span></div>}
              <div className="summary-total"><span>Total</span><span>${totalPayable.toFixed(2)}</span></div>
              <div className="coupon-box">
                <input
                  placeholder="Coupon (SAVE10)"
                  value={couponCode}
                  onChange={(event) => setCouponCode(event.target.value)}
                  aria-label="Coupon code"
                />
                <Button variant="secondary" type="button" onClick={() => setCouponCode('')}>
                  Clear
                </Button>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
