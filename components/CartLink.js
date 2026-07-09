'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cartCount } from '../lib/cart';

export default function CartLink() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const update = () => setCount(cartCount());
    update();
    window.addEventListener('cart-updated', update);
    return () => window.removeEventListener('cart-updated', update);
  }, []);

  return <Link href="/panier">Panier{count > 0 ? ` (${count})` : ''}</Link>;
}
