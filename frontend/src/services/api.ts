import axios, { AxiosError } from 'axios';

import type { Product } from '../types/index';
import { API_CONFIG } from '../utils/constants';

export const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT
});

// (Auth removed) request interceptor retained minimal for future extension
api.interceptors.request.use((config) => config);

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Centralized error logging; could integrate toast system
    console.error('API error', error?.response || error.message);
    return Promise.reject(error);
  }
);

export const get = async <T>(url: string) => {
  const res = await api.get<T>(url);
  return res.data;
};


// Products
export const getProducts = () => get<Product[]>('/products');
export const getProduct = (id: number) => get<Product>(`/products/${id}`);
export const getCategories = () => get<string[]>('/products/categories');
export const getProductsLimited = (limit: number) => get<Product[]>(`/products?limit=${limit}`);
export const getProductsByCategory = (category: string) => get<Product[]>(`/products/category/${encodeURIComponent(category)}`);
