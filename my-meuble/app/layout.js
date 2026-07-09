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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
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
