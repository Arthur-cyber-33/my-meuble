import Stripe from 'stripe';
import { NextResponse } from 'next/server';
import { getProduct } from '../../../lib/products';

export async function POST(req) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const { items } = await req.json();

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Panier vide.' }, { status: 400 });
    }

    // Les prix viennent TOUJOURS du serveur (jamais du client)
    const lineItems = items.map(({ id, qty }) => {
      const product = getProduct(id);
      if (!product) throw new Error(`Produit inconnu : ${id}`);
      return {
        quantity: Math.max(1, Math.min(20, Number(qty) || 1)),
        price_data: {
          currency: 'eur',
          unit_amount: product.price,
          product_data: { name: product.name, images: [product.image] }
        }
      };
    });

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems,
      shipping_address_collection: { allowed_countries: ['FR', 'BE', 'LU', 'CH'] },
      phone_number_collection: { enabled: true },
      success_url: `${siteUrl}/merci`,
      cancel_url: `${siteUrl}/panier`,
      // On mémorise le contenu du panier pour la commande fournisseur (webhook)
      metadata: {
        cart: JSON.stringify(items.map(({ id, qty }) => ({ id, qty })))
      }
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('checkout error:', err);
    return NextResponse.json({ error: 'Impossible de créer le paiement.' }, { status: 500 });
  }
}
