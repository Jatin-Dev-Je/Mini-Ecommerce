import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

import type { Product } from '../../types/index';
import { loadJSON, saveJSON } from '../../utils/storage';
import { CACHE_KEYS, API_CONFIG } from '../../utils/constants';
import { getProducts, getProduct, getCategories, getProductsLimited } from '../../services/api';

export interface ProductsState {
  products: Product[];
  byId: Record<string, Product>;
  status: 'idle' | 'loading' | 'error' | 'success';
  error?: string;
  lastFetched?: number; // epoch ms
  // categories related
  categories: string[];
  categoriesStatus: 'idle' | 'loading' | 'error' | 'success';
  categoriesError?: string;
  // pagination
  limit: number;
}

const initialState: ProductsState = {
  products: [],
  byId: {},
  status: 'idle',
  categories: [],
  categoriesStatus: 'idle',
  limit: 0
};

export const fetchProducts = createAsyncThunk<Product[]>('products/fetchAll', async () => {
  const cached = loadJSON<{ data: Product[]; ts: number }>(CACHE_KEYS.PRODUCTS);
  if (cached && Date.now() - cached.ts < API_CONFIG.TTL_MS) {
    return cached.data;
  }
  const data = await getProducts();
  saveJSON(CACHE_KEYS.PRODUCTS, { data, ts: Date.now() });
  return data;
});

export const fetchProductById = createAsyncThunk<Product, number>('products/fetchById', async (id) => {
  // detail caching by id optional (simplified)
  return await getProduct(id);
});

export const fetchCategories = createAsyncThunk<string[]>('products/fetchCategories', async () => {
  const cached = loadJSON<{ data: string[]; ts: number }>(CACHE_KEYS.CATEGORIES);
  if (cached && Date.now() - cached.ts < API_CONFIG.TTL_MS) {
    return cached.data;
  }
  const data = await getCategories();
  saveJSON(CACHE_KEYS.CATEGORIES, { data, ts: Date.now() });
  return data;
});

// Limited products for pagination (refetches entire subset each time)
export const fetchProductsLimited = createAsyncThunk<Product[], number>(
  'products/fetchLimited',
  async (limit) => {
    return await getProductsLimited(limit);
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.status = 'success';
        state.products = action.payload;
        state.lastFetched = Date.now();
        action.payload.forEach((p) => {
          state.byId[p.id.toString()] = p;
        });
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProductById.fulfilled, (state, action: PayloadAction<Product>) => {
        state.status = 'success';
        const p = action.payload;
        state.byId[p.id.toString()] = p;
        // if not already in list, push for convenience
        if (!state.products.find((x: Product) => x.id === p.id)) {
          state.products.push(p);
        }
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      })
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesStatus = 'loading';
        state.categoriesError = undefined;
      })
      .addCase(fetchCategories.fulfilled, (state, action: PayloadAction<string[]>) => {
        state.categoriesStatus = 'success';
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesStatus = 'error';
        state.categoriesError = action.error.message;
      })
      .addCase(fetchProductsLimited.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProductsLimited.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.status = 'success';
        state.products = action.payload;
        state.limit = action.payload.length;
        action.payload.forEach((p) => {
          state.byId[p.id.toString()] = p;
        });
      })
      .addCase(fetchProductsLimited.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      });
  }
});

export default productsSlice.reducer;
