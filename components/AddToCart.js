'use client';

import { useState } from 'react';
import { addToCart } from '../lib/cart';

export default function AddToCart({ product }) {
  const [added, setAdded] = useState(false);

  return (
    <button
      className="btn"
      onClick={() => {
        addToCart(product.id);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
      }}
    >
      {added ? 'Ajouté ✓' : 'Ajouter au panier'}
    </button>
  );
}
