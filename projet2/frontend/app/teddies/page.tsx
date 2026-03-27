import Link from "next/link";

type Teddy = {
  _id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  colors?: string[];
};

async function getTeddies(): Promise<Teddy[]> {
  const res = await fetch("http://localhost:3001/api/teddies", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Impossible de charger les teddies");
  }

  return res.json();
}

export default async function TeddiesPage() {
  const teddies = await getTeddies();

  return (
    <main>
      <h1 className="page-title">Nos nounours</h1>

      <div className="products-grid">
        {teddies.map((teddy) => (
          <article key={teddy._id} className="product-card">
            <img src={teddy.imageUrl} alt={teddy.name} />
            <h2>{teddy.name}</h2>
            <p>{teddy.description}</p>
            <p className="product-price">{(teddy.price / 100).toFixed(2)} €</p>

            <Link href={`/product/teddies/${teddy._id}`} className="product-link">
              Voir le détail
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}