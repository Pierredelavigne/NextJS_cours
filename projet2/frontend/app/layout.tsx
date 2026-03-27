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
        <header style={{ padding: "1rem", borderBottom: "1px solid #ddd" }}>
          <nav style={{ display: "flex", gap: "1rem" }}>
            <Link href="/">Accueil</Link>
            <Link href="/teddies">Teddies</Link>
            <Link href="/cameras">Cameras</Link>
            <Link href="/furniture">Furniture</Link>
            <Link href="/cart">Panier</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}