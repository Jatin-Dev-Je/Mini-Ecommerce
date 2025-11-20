import { createSelector } from '@reduxjs/toolkit';

import type { Product } from '../types';

import type { CartItem } from './slices/cartSlice';
import type { RootState } from './index';

export const selectProductsState = (state: RootState) => state.products;
export const selectAllProducts = (state: RootState) => state.products.products as Product[];
export const selectSearch = (_: RootState, searchQuery: string) => searchQuery;
export const selectCategory = (_: RootState, _search: string, selectedCategory: string) => selectedCategory;

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectSearch, selectCategory],
  (products, searchQuery, selectedCategory) => {
    const searchLowercase = searchQuery.toLowerCase();
    return products.filter((product: Product) => {
      const matchesSearchQuery = product.title.toLowerCase().includes(searchLowercase);
      const matchesSelectedCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearchQuery && matchesSelectedCategory;
    });
  }
);

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartTotal = (state: RootState) => 
  state.cart.items.reduce((total: number, item: CartItem) => total + item.price * item.quantity, 0);
