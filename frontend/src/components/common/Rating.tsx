import React, { useMemo } from 'react';

interface Props { value: number; max?: number }

// Star rating with partial fill using CSS gradient mask.
const Rating: React.FC<Props> = ({ value, max = 5 }) => {
  const fillPct = useMemo(() => Math.max(0, Math.min(100, (value / max) * 100)), [value, max]);
  const rounded = Math.round(value * 10) / 10;
  return (
    <span className="rating" aria-label={`Rating ${rounded} out of ${max}`}> 
      <span className="rating-stars" style={{ ['--rating-fill' as string]: `${fillPct}%` }}>
        {Array.from({ length: max }).map((_, i) => (
          <span key={i} className="rating-star">★</span>
        ))}
      </span>
      <span className="rating-value">{rounded}</span>
    </span>
  );
};

export default Rating;
