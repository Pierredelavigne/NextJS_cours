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
    <main style={{ padding: "2rem" }}>
      <h1>Nos nounours</h1>

      <div style={{ display: "grid", gap: "1.5rem", marginTop: "2rem" }}>
        {teddies.map((teddy) => (
          <div
            key={teddy._id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "12px",
              padding: "1rem",
            }}
          >
            <img
              src={teddy.imageUrl}
              alt={teddy.name}
              width={220}
              style={{ borderRadius: "8px" }}
            />
            <h2>{teddy.name}</h2>
            <p>{teddy.description}</p>
            <p>{(teddy.price / 100).toFixed(2)} €</p>

            <Link href={`/product/teddies/${teddy._id}`}>
              Voir le détail
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}