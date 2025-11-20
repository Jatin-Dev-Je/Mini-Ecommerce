import { describe, it, expect } from 'vitest';
import cartReducer, { addItem, updateQuantity, removeItem, clearCart } from '../../store/slices/cartSlice';

describe('cartSlice', () => {
  it('adds item', () => {
    const state = { items: [] };
    const next = cartReducer(state, addItem({ id: 1, title: 'A', price: 10, image: '', quantity: 1 }));
    expect(next.items.length).toBe(1);
  });

  it('increments quantity on duplicate add', () => {
    const state = { items: [{ id: 1, title: 'A', price: 10, image: '', quantity: 1 }] };
    const next = cartReducer(state, addItem({ id: 1, title: 'A', price: 10, image: '', quantity: 2 }));
    expect(next.items[0].quantity).toBe(3);
  });

  it('updates quantity', () => {
    const state = { items: [{ id: 1, title: 'A', price: 10, image: '', quantity: 1 }] };
    const next = cartReducer(state, updateQuantity({ id: 1, quantity: 5 }));
    expect(next.items[0].quantity).toBe(5);
  });

  it('removes item', () => {
    const state = { items: [{ id: 1, title: 'A', price: 10, image: '', quantity: 1 }] };
    const next = cartReducer(state, removeItem(1));
    expect(next.items.length).toBe(0);
  });

  it('clears cart', () => {
    const state = { items: [{ id: 1, title: 'A', price: 10, image: '', quantity: 1 }] };
    const next = cartReducer(state, clearCart());
    expect(next.items.length).toBe(0);
  });
});
