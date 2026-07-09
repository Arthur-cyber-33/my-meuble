'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCart, setQty, clearCart } from '../../lib/cart';
import { formatPrice } from '../../lib/products';
import productsData from '../../data/products.json';

export default function CartPage() {
  const [lines, setLines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const refresh = () => {
    const cart = getCart();
    setLines(
      cart
        .map((l) => {
          const p = productsData.find((p) => p.id === l.id);
          return p ? { ...p, qty: l.qty } : null;
        })
        .filter(Boolean)
    );
  };

  useEffect(() => {
    refresh();
    window.addEventListener('cart-updated', refresh);
    return () => window.removeEventListener('cart-updated', refresh);
  }, []);

  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);

  async function checkout() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: lines.map((l) => ({ id: l.id, qty: l.qty })) })
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || 'Erreur lors de la création du paiement.');
        setLoading(false);
      }
    } catch {
      setError('Erreur réseau, réessayez.');
      setLoading(false);
    }
  }

  if (lines.length === 0) {
    return (
      <div style={{ padding: '60px 0', textAlign: 'center' }}>
        <h1>Votre panier est vide</h1>
        <p style={{ margin: '16px 0' }}>
          <Link href="/" className="btn secondary">Voir la boutique</Link>
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 0', maxWidth: 700 }}>
      <h1 style={{ marginBottom: 20 }}>Votre panier</h1>
      {lines.map((l) => (
        <div key={l.id} className="cart-line">
          <img src={l.image} alt={l.name} />
          <div className="grow">
            <strong>{l.name}</strong>
            <div>{formatPrice(l.price)}</div>
          </div>
          <div className="qty">
            <button onClick={() => setQty(l.id, l.qty - 1)}>−</button>
            <span>{l.qty}</span>
            <button onClick={() => setQty(l.id, l.qty + 1)}>+</button>
          </div>
        </div>
      ))}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24 }}>
        <strong style={{ fontSize: '1.2rem' }}>Total : {formatPrice(total)}</strong>
        <div>
          <button className="btn secondary" style={{ marginRight: 10 }} onClick={clearCart}>Vider</button>
          <button className="btn" disabled={loading} onClick={checkout}>
            {loading ? 'Redirection…' : 'Payer'}
          </button>
        </div>
      </div>
      {error && <p style={{ color: '#c0392b', marginTop: 12 }}>{error}</p>}
      <p style={{ marginTop: 16, fontSize: '.85rem', color: '#8a8078' }}>
        Livraison offerte · Adresse de livraison demandée à l'étape de paiement.
      </p>
    </div>
  );
}
