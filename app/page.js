import Link from 'next/link';
import { getProducts, formatPrice, discount } from '../lib/products';

function Card({ p }) {
  const d = discount(p);
  return (
    <Link href={`/produit/${p.id}`} className="card">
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
}

export default function Home() {
  const products = getProducts();
  const featured = products.find((p) => p.featured) || products[0];
  const selection = products.filter((p) => p.id !== featured.id);
  const d = discount(featured);

  return (
    <>
      <section className="hero">
        <div className="text">
          <div className="kicker">Notre sélection du moment</div>
          <h1>{featured.name}</h1>
          <p>{featured.description}</p>
          <span className="price-tag">
            {formatPrice(featured.price)}
            {featured.oldPrice && <s>{formatPrice(featured.oldPrice)}</s>}
            {d && <span style={{ color: 'var(--promo)', marginLeft: 10 }}>−{d}%</span>}
          </span>
          <Link href={`/produit/${featured.id}`} className="btn">Découvrir</Link>
        </div>
        <img src={featured.image} alt={featured.name} />
      </section>

      <div className="section-head">
        <h2>Notre sélection</h2>
      </div>
      <section className="grid">
        {selection.map((p) => <Card key={p.id} p={p} />)}
      </section>

      <section className="reassurance">
        <div className="item"><span className="ico">🔒</span><strong>Paiement sécurisé</strong>par carte via Stripe</div>
        <div className="item"><span className="ico">🚚</span><strong>Livraison incluse</strong>France & Belgique</div>
        <div className="item"><span className="ico">↩️</span><strong>14 jours</strong>pour changer d'avis</div>
        <div className="item"><span className="ico">💬</span><strong>Service client</strong>réponse sous 48 h</div>
      </section>

      <section className="seo-block">
        <h2>My Meuble : le mobilier qui vous ressemble</h2>
        <p>
          My Meuble vous accompagne dans l'aménagement de votre intérieur avec une sélection
          de meubles au style affirmé : canapés confortables, tables en bois, assises
          élégantes, rangements malins et luminaires chaleureux. Chaque pièce est choisie
          pour son design, sa qualité et son prix juste, et livrée directement chez vous.
        </p>
      </section>
    </>
  );
}
