import { notFound } from 'next/navigation';
import { getProduct, getProducts, formatPrice, discount } from '../../../lib/products';
import AddToCart from '../../../components/AddToCart';

export function generateStaticParams() {
  return getProducts().map((p) => ({ id: p.id }));
}

export default function ProductPage({ params }) {
  const product = getProduct(params.id);
  if (!product) notFound();
  const d = discount(product);

  return (
    <div className="product-page">
      <div className="img-wrap">
        {d && <span className="badge-promo">−{d}%</span>}
        <img src={product.image} alt={product.name} />
      </div>
      <div>
        <span className="cat">{product.categoryLabel}</span>
        <h1>{product.name}</h1>
        <p style={{ color: '#555' }}>{product.description}</p>
        <p className="product-price">
          {formatPrice(product.price)}
          {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
        </p>
        <p className="eco">Livraison incluse · Retour sous 14 jours</p>
        <AddToCart product={product} />
        <p style={{ marginTop: 20, fontSize: '.85rem', color: '#8a8580' }}>
          🔒 Paiement sécurisé par Stripe · 🚚 Livraison France & Belgique
        </p>
      </div>
    </div>
  );
}
