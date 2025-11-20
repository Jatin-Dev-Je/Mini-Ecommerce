import type { CartItem } from '../store/slices/cartSlice';

import { CACHE_KEYS } from './constants';

export function loadJSON<T = unknown>(key: string): T | undefined {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return undefined;
    return JSON.parse(raw) as T;
  } catch {
    return undefined;
  }
}

export function saveJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore write errors (private mode, quota, etc.)
  }
}

// Cart persistence helpers
export function loadCartItems(): CartItem[] | undefined {
  return loadJSON<CartItem[]>(CACHE_KEYS.CART_ITEMS);
}

export function saveCartItems(items: CartItem[]): void {
  saveJSON(CACHE_KEYS.CART_ITEMS, items);
}
