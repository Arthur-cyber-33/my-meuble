'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { clearCart } from '../../lib/cart';

export default function MerciPage() {
  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div style={{ padding: '90px 0', textAlign: 'center' }}>
      <h1>Merci pour votre commande</h1>
      <p style={{ margin: '18px auto 28px', maxWidth: 480, color: '#6f6b66' }}>
        Votre paiement a bien été reçu. Vous recevrez un e-mail de confirmation,
        puis un numéro de suivi dès l'expédition de votre commande.
      </p>
      <Link href="/" className="btn">Retour à la boutique</Link>
    </div>
  );
}
