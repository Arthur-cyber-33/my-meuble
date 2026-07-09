import Link from 'next/link';
import { getProducts, formatPrice } from '../lib/products';

export default function Home() {
  const products = getProducts();
  const featured = products.find((p) => p.featured) || products[0];
  const others = products.filter((p) => p.id !== featured.id);

  return (
    <>
      <section className="hero">
        <div>
          <div className="kicker">Nouveauté — édition limitée</div>
          <h1>{featured.name}</h1>
          <p>{featured.description}</p>
          <span className="price-tag">{formatPrice(featured.price)} · Livraison incluse</span>
          <Link href={`/produit/${featured.id}`} className="btn">Découvrir</Link>
        </div>
        <img src={featured.image} alt={featured.name} />
      </section>

      <h2 className="section-title">Compléter votre salon</h2>
      <section className="grid">
        {others.map((p) => (
          <Link key={p.id} href={`/produit/${p.id}`} className="card">
            <img src={p.image} alt={p.name} />
            <div className="body">
              <span className="cat">{p.category}</span>
              <h3>{p.name}</h3>
              <div className="price">{formatPrice(p.price)}</div>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
