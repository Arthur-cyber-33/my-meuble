import { notFound } from 'next/navigation';
import { getProduct, getProducts, formatPrice } from '../../../lib/products';
import AddToCart from '../../../components/AddToCart';

export function generateStaticParams() {
  return getProducts().map((p) => ({ id: p.id }));
}

export default function ProductPage({ params }) {
  const product = getProduct(params.id);
  if (!product) notFound();

  return (
    <div className="product-page">
      <img src={product.image} alt={product.name} />
      <div>
        <span className="cat">{product.category}</span>
        <h1>{product.name}</h1>
        <p style={{ margin: '16px 0' }}>{product.description}</p>
        <p className="price" style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 20 }}>
          {formatPrice(product.price)}
        </p>
        <AddToCart product={product} />
        <p style={{ marginTop: 20, fontSize: '.85rem', color: '#8a8078' }}>
          Livraison sous 8 à 15 jours ouvrés · Paiement sécurisé par Stripe
        </p>
      </div>
    </div>
  );
}
