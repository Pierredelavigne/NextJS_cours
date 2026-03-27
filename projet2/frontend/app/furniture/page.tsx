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
    <main style={{ padding: "2rem" }}>
      <h1>Nos meubles</h1>

      <div style={{ display: "grid", gap: "1.5rem", marginTop: "2rem" }}>
        {furniture.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "12px",
              padding: "1rem",
            }}
          >
            <img
              src={item.imageUrl}
              alt={item.name}
              width={220}
              style={{ borderRadius: "8px" }}
            />
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <p>{(item.price / 100).toFixed(2)} €</p>

            <Link href={`/product/furniture/${item._id}`}>
              Voir le détail
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}