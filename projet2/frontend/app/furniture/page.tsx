import Link from "next/link";

type Furniture = {
  _id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  varnish?: string[];
};

async function getFurniture(): Promise<Furniture[]> {
  const res = await fetch("http://localhost:3001/api/furniture", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Impossible de charger les meubles");
  }

  return res.json();
}

export default async function FurniturePage() {
  const furniture = await getFurniture();

  return (
    <main>
      <h1 className="page-title">Nos meubles</h1>

      <div className="products-grid">
        {furniture.map((item) => (
          <article key={item._id} className="product-card">
            <img src={item.imageUrl} alt={item.name} />
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <p className="product-price">{(item.price / 100).toFixed(2)} €</p>

            <Link href={`/product/furniture/${item._id}`} className="product-link">
              Voir le détail
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}