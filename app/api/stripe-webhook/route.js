import Stripe from 'stripe';
import { NextResponse } from 'next/server';
import { getProduct } from '../../../lib/products';
import { createCjOrder } from '../../../lib/cj';

/**
 * Webhook Stripe : appelé automatiquement quand un paiement aboutit.
 * → C'est ICI que la commande part automatiquement chez le fournisseur.
 *
 * Config Stripe : Développeurs > Webhooks > Ajouter un endpoint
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
      const cart = JSON.parse(session.metadata?.cart || '[]');

      const ship = session.shipping_details || session.customer_details;
      const addr = ship?.address;
      if (!addr) throw new Error('Adresse de livraison manquante');

      const products = cart.map(({ id, qty }) => {
        const p = getProduct(id);
        if (!p || !p.cjVid || p.cjVid.startsWith('REMPLACER')) {
          throw new Error(`Produit ${id} sans cjVid configuré`);
        }
        return { vid: p.cjVid, quantity: qty };
      });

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

      console.log(`OK commande CJ créée pour ${session.id}:`, cjOrder);
    } catch (err) {
      // Erreur loggée, réponse 200 pour éviter les retries infinis de Stripe.
      // En production : ajouter une alerte e-mail pour commander à la main.
      console.error(`ECHEC commande fournisseur pour ${session.id}:`, err.message);
    }
  }

  return NextResponse.json({ received: true });
}
