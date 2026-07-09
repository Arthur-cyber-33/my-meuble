import Stripe from 'stripe';
import { NextResponse } from 'next/server';
import { getProduct } from '../../../lib/products';
import { createCjOrder } from '../../../lib/cj';

/**
 * Webhook Stripe : appelé automatiquement par Stripe quand un paiement aboutit.
 * → C'est ICI que la commande part automatiquement chez le fournisseur en Chine.
 *
 * À configurer dans Stripe : Développeurs > Webhooks > Ajouter un endpoint
 *   URL : https://TON-SITE/api/stripe-webhook
 *   Événement : checkout.session.completed
 */
export async function POST(req) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const body = await req.text();
  const signature = req.headers.get('stripe-signature');

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Signature webhook invalide:', err.message);
    return NextResponse.json({ error: 'Signature invalide' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;

    try {
      // 1. Récupérer le panier mémorisé lors du checkout
      const cart = JSON.parse(session.metadata?.cart || '[]');

      // 2. Adresse de livraison saisie par le client chez Stripe
      const ship = session.shipping_details || session.customer_details;
      const addr = ship?.address;
      if (!addr) throw new Error('Adresse de livraison manquante');

      // 3. Convertir les produits du site en variantes CJ
      const products = cart.map(({ id, qty }) => {
        const p = getProduct(id);
        if (!p || !p.cjVid || p.cjVid.startsWith('REMPLACER')) {
          throw new Error(`Produit ${id} sans cjVid configuré`);
        }
        return { vid: p.cjVid, quantity: qty };
      });

      // 4. Commander automatiquement chez le fournisseur
      const cjOrder = await createCjOrder({
        orderNumber: session.id,
        shipping: {
          name: ship.name,
          phone: session.customer_details?.phone || '',
          address: [addr.line1, addr.line2].filter(Boolean).join(', '),
          city: addr.city,
          province: addr.state || addr.city,
          zip: addr.postal_code,
          countryCode: addr.country
        },
        products
      });

      console.log(`✅ Commande CJ créée pour ${session.id}:`, cjOrder);
    } catch (err) {
      // On log l'erreur mais on renvoie 200 pour éviter que Stripe ne réessaie
      // indéfiniment. En production : prévoir une alerte e-mail ici pour pouvoir
      // passer la commande à la main si l'automatisation échoue.
      console.error(`❌ Échec commande fournisseur pour ${session.id}:`, err.message);
    }
  }

  return NextResponse.json({ received: true });
}
