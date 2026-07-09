import './globals.css';
import Link from 'next/link';
import CartLink from '../components/CartLink';

export const metadata = {
  title: 'My Meuble — Mobilier design & épuré',
  description: 'Canapés, tables et déco au design scandinave moderne, livrés chez vous.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <header className="site">
          <div className="inner">
            <Link href="/" className="logo">MY <span>MEUBLE</span></Link>
            <nav>
              <Link href="/">Boutique</Link>
              <CartLink />
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site">
          <p>© {new Date().getFullYear()} My Meuble — contact.monpetitchantier@gmail.com</p>
          <p>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/cgv">CGV</Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
