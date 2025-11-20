import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchProducts, fetchCategories, fetchProductsLimited } from '../store/slices/productsSlice';
import { useDebounce } from '../hooks/useDebounce';
import { selectFilteredProducts } from '../store/selectors';
import type { Product } from '../types';
import type { RootState, AppDispatch } from '../store';
// Loader retained for potential future progressive enhancement (not used in skeleton approach)
// import { Loader } from '../components/common/Loader';
import { ErrorMessage } from '../components/common/ErrorMessage';
import ProductCard from '../components/common/ProductCard';
import SkeletonCard from '../components/common/SkeletonCard';

const ProductListPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { status, error, categories, categoriesStatus, limit } = useSelector(
    (state: RootState) => state.products
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Initial data fetch
  useEffect(() => {
    if (status === 'idle') {
      // Initial limited fetch (8 products)
      dispatch(fetchProductsLimited(8));
    }
    if (categoriesStatus === 'idle') {
      dispatch(fetchCategories());
    }
  }, [status, categoriesStatus, dispatch]);

  const handleLoadMore = () => {
    const nextLimit = limit + 8;
    dispatch(fetchProductsLimited(nextLimit));
  };

  const filteredProducts = useSelector((state: RootState) => 
    selectFilteredProducts(state, debouncedSearchQuery, selectedCategory)
  );

  if (status === 'loading') {
    return (
      <div className="container py-4" aria-busy="true">
        <h1 className="mb-3">Products</h1>
        <div className="grid grid-auto-fill gap-4" aria-label="Loading products">
          {Array.from({ length: 8 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      </div>
    );
  }
  if (status === 'error') {
    return (
      <div className="container py-4">
        <ErrorMessage error={error || 'Failed to load products'} />
        <button
          className="button mt-2"
          onClick={() => dispatch(fetchProducts())}
          aria-label="Retry loading products"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h1 className="mb-3">Products</h1>
      <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
        <input
          placeholder="Search products..."
          aria-label="Search products"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          style={{ padding: '0.5rem', flex: '1 1 220px', minWidth: 180 }}
        />
        <select
          value={selectedCategory}
          aria-label="Filter by category"
          onChange={(event) => setSelectedCategory(event.target.value)}
          style={{ padding: '0.5rem', minWidth: 160 }}
        >
          <option value="all">All Categories</option>
          {categoriesStatus === 'loading' && <option disabled>Loading...</option>}
          {categoriesStatus === 'error' && (
            <option disabled>Error loading categories</option>
          )}
          {categoriesStatus === 'success' &&
            categories.map((categoryName: string) => (
              <option key={categoryName} value={categoryName}>
                {categoryName}
              </option>
            ))}
        </select>
      </div>
      <div className="grid grid-auto-fill gap-4" aria-live="polite" aria-busy={status === 'loading'}>
        {filteredProducts.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="live-count" aria-live="polite">
        {status === 'success' && `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''} shown`}
      </div>
      {status === 'success' && limit < 20 && (
        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <button
            className="button"
            onClick={handleLoadMore}
            aria-label="Load more products"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Loading...' : 'Load More'}
          </button>
          <div style={{ fontSize: '0.7rem', marginTop: 6, opacity: 0.7 }}>
            Showing {filteredProducts.length} of {Math.max(limit, filteredProducts.length)} (demo total ≈20)
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductListPage;
