'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { clearCart } from '../../lib/cart';

export default function MerciPage() {
  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div style={{ padding: '80px 0', textAlign: 'center' }}>
      <h1>Merci pour votre commande ! 🎉</h1>
      <p style={{ margin: '16px auto', maxWidth: 500 }}>
        Votre paiement a bien été reçu. Vous recevrez un e-mail de confirmation,
        puis un numéro de suivi dès l'expédition de votre colis (8 à 15 jours ouvrés).
      </p>
      <Link href="/" className="btn">Retour à la boutique</Link>
    </div>
  );
}
