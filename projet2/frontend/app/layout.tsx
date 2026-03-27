import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orinoco",
  description: "Boutique e-commerce NextJS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <header className="site-header">
          <nav className="site-nav">
            <Link href="/" className="nav-logo">
              Orinoco
            </Link>

            <div className="nav-links">
              <Link href="/">Accueil</Link>
              <Link href="/teddies">Teddies</Link>
              <Link href="/cameras">Cameras</Link>
              <Link href="/furniture">Furniture</Link>
              <Link href="/cart">Panier</Link>
            </div>
          </nav>
        </header>

        <main className="page-container">{children}</main>
      </body>
    </html>
  );
}