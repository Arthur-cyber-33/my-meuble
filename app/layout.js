import './globals.css';
import Link from 'next/link';
import CartLink from '../components/CartLink';
import { CATEGORIES } from '../lib/products';

export const metadata = {
  title: 'My Meuble — Le mobilier qui vous ressemble',
  description: 'Canapés, tables, assises et déco au style affirmé, à prix juste. Livraison en France et en Belgique.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <div className="promo-bar">
          Les soldes d'été continuent : <strong>jusqu'à −20 % sur tout le site</strong>
        </div>
        <header className="site">
          <div className="inner">
            <Link href="/" className="logo">My<span>Meuble</span></Link>
            <nav>
              <Link href="/">Accueil</Link>
              <CartLink />
            </nav>
          </div>
        </header>
        <div className="cat-bar">
          <div className="inner">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/categorie/${c.slug}`}>{c.label}</Link>
            ))}
          </div>
        </div>
        <main className="container">{children}</main>
        <footer className="site">
          <div className="cols">
            <div>
              <h4>My Meuble</h4>
              <ul>
                <li>Le mobilier qui vous ressemble, à prix juste.</li>
                <li>contact.monpetitchantier@gmail.com</li>
              </ul>
            </div>
            <div>
              <h4>Infos pratiques</h4>
              <ul>
                <li><Link href="/cgv">CGV</Link></li>
                <li><Link href="/mentions-legales">Mentions légales</Link></li>
              </ul>
            </div>
            <div>
              <h4>Livraison & paiement</h4>
              <ul>
                <li>Paiement sécurisé par Stripe</li>
                <li>Livraison France & Belgique</li>
              </ul>
            </div>
            <div>
              <h4>Service client</h4>
              <ul>
                <li>Réponse sous 48 h ouvrées</li>
                <li>contact.monpetitchantier@gmail.com</li>
              </ul>
            </div>
          </div>
          <div className="bottom">© {new Date().getFullYear()} My Meuble — Tous droits réservés</div>
        </footer>
      </body>
    </html>
  );
}
