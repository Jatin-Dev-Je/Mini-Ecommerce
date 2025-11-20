import { describe, it, expect } from 'vitest';
import { selectFilteredProducts } from '../../store/selectors';
import type { RootState } from '../../store';

const makeState = (titles: string[], categories: string[]): RootState => ({
  products: {
    products: titles.map((t, idx) => ({ id: idx + 1, title: t, price: 10, category: categories[idx] || 'misc' })),
    byId: {},
    status: 'success',
    error: null,
    categories,
    categoriesStatus: 'success'
  },
  cart: { items: [] }
} as unknown as RootState);

describe('selectFilteredProducts', () => {
  it('returns all when search empty & category all', () => {
    const state = makeState(['Alpha', 'Beta'], ['a', 'b']);
    const result = selectFilteredProducts(state, '', 'all');
    expect(result.length).toBe(2);
  });

  it('filters by search (case-insensitive)', () => {
    const state = makeState(['Red Shirt', 'Blue Pants'], ['clothes', 'clothes']);
    const result = selectFilteredProducts(state, 'blue', 'all');
    expect(result).toHaveLength(1);
    expect(result[0].title).toMatch(/Blue/);
  });

  it('filters by category', () => {
    const state = makeState(['Item1', 'Item2', 'Item3'], ['catA', 'catB', 'catA']);
    const result = selectFilteredProducts(state, '', 'catB');
    expect(result).toHaveLength(1);
    expect(result[0].category).toBe('catB');
  });

  it('applies both search and category filters', () => {
    const state = makeState(['Red Apple', 'Green Apple', 'Red Grape'], ['fruit', 'fruit', 'fruit']);
    const result = selectFilteredProducts(state, 'red', 'fruit');
    expect(result.map(p => p.title)).toEqual(['Red Apple', 'Red Grape']);
  });
});
