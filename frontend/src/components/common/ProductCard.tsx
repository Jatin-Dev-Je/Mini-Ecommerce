import React from 'react';
import { Link } from 'react-router-dom';

import type { Product } from '../../types';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="card" aria-label={product.title}>
      <div className="card-media">
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="card-badge-price">${product.price.toFixed(2)}</span>
      </div>
      <div className="card-content">
        <div className="card-title" title={product.title}>{product.title}</div>
      </div>
    </Link>
  );
};

export default ProductCard;
