import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../store/slices/productsSlice';
import type { RootState, AppDispatch } from '../store';
import { Loader } from '../components/common/Loader';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { addItem } from '../store/slices/cartSlice';
import Rating from '../components/common/Rating';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const product = useSelector((s: RootState) => (id ? s.products.byId[id] : undefined));
  const status = useSelector((s: RootState) => s.products.status);
  const error = useSelector((s: RootState) => s.products.error);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (id && !product) {
      dispatch(fetchProductById(Number(id)));
    }
  }, [id, product, dispatch]);

  if (status === 'loading' && !product) return <Loader label="Loading product..." />;
  if (status === 'error') return <ErrorMessage error={error || 'Failed to load product'} />;
  if (!product) return <div>Product not found.</div>;


  const handleAdd = () => {
    dispatch(
      addItem({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: qty
      })
    );
  };

  return (
    <div className="container py-4" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
      <div>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: '100%', maxWidth: 420, objectFit: 'contain' }}
        />
      </div>
      <div>
        <h2 className="mb-2">{product.title}</h2>
        {product.rating && (
          <div style={{ marginBottom: 8 }}>
            <Rating value={product.rating.rate} />{' '}
            <small style={{ opacity: 0.7 }}>({product.rating.count})</small>
          </div>
        )}
        <p className="text-dim mb-3" style={{ maxWidth: 60 + 'ch' }}>{product.description}</p>
        <p style={{ fontWeight: 600, fontSize: 20 }}>${product.price.toFixed(2)}</p>
        <div className="flex gap-2 mt-2" style={{ alignItems: 'center' }}>
          <label style={{ fontSize: 14 }} htmlFor="qty-select">
            Qty:
            <select
              id="qty-select"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              style={{ marginLeft: 4 }}
            >
              {Array.from({ length: 5 }, (_, i) => i + 1).map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <button className="button" onClick={handleAdd}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
