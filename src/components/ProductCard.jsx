// src/components/ProductCard.jsx
import React, { useEffect } from 'react';
import { usePredictiveIntent } from '../hooks/usePredictiveIntent';
import { triggerPreFetch } from '../services/prefetchManager';

export default function ProductCard() {
  const { intent } = usePredictiveIntent();

  useEffect(() => {
    if (intent === "HIGH_INTENT_CONVERSION") {
      // Jaise hi high intent pata chale, agle page ka data pre-fetch kar lo
      triggerPreFetch('/api/product-details');
    }
  }, [intent]);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc' }}>
      <h3>Product Item</h3>
      <p>Current User State: <b>{intent}</b></p>
    </div>
  );
}