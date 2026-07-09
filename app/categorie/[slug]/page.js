import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getByCategory, getCategory, formatPrice, discount, CATEGORIES } from '../../../lib/products';

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export default function CategoryPage({ params }) {
  const cat = getCategory(params.slug);
  if (!cat) notFound();
  const products = getByCategory(params.slug);

  return (
    <>
      <div className="section-head">
        <h2>{cat.label}</h2>
        <Link href="/">← Retour à l'accueil</Link>
      </div>
      {products.length === 0 ? (
        <p style={{ padding: '30px 0', color: 'var(--gris)' }}>Bientôt disponible dans cette catégorie.</p>
      ) : (
        <section className="grid">
          {products.map((p) => {
            const d = discount(p);
            return (
              <Link key={p.id} href={`/produit/${p.id}`} className="card">
                <div className="img-wrap">
                  {d && <span className="badge-promo">−{d}%</span>}
                  <img src={p.image} alt={p.name} />
                </div>
                <div className="body">
                  <span className="cat">{p.categoryLabel}</span>
                  <h3>{p.name}</h3>
                  <div className="price">
                    {formatPrice(p.price)}
                    {p.oldPrice && <s>{formatPrice(p.oldPrice)}</s>}
                  </div>
                </div>
              </Link>
            );
          })}
        </section>
      )}
    </>
  );
}
