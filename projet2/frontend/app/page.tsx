import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <p className="hero-badge">Boutique premium</p>
        <h1>Découvrez notre univers e-commerce</h1>
        <p className="hero-text">
          Explorez une boutique moderne avec des teddies, des cameras et du
          mobilier dans une interface sombre, élégante et inspirée des univers
          tech premium.
        </p>

        <div className="hero-actions">
          <Link href="/teddies" className="primary-btn">
            Explorer la boutique
          </Link>
          <Link href="/cart" className="secondary-btn">
            Voir le panier
          </Link>
        </div>
      </section>

      <section className="category-grid">
        <article className="category-card">
          <h2>Teddies</h2>
          <p>Des produits chaleureux et personnalisables.</p>
          <Link href="/teddies" className="product-link">
            Voir les teddies
          </Link>
        </article>

        <article className="category-card">
          <h2>Cameras</h2>
          <p>Une sélection orientée photo et performance.</p>
          <Link href="/cameras" className="product-link">
            Voir les cameras
          </Link>
        </article>

        <article className="category-card">
          <h2>Furniture</h2>
          <p>Du mobilier au rendu premium et moderne.</p>
          <Link href="/furniture" className="product-link">
            Voir le mobilier
          </Link>
        </article>
      </section>
    </main>
  );
}