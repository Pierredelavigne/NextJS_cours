import Link from "next/link";

type Camera = {
  _id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  lenses?: string[];
};

async function getCameras(): Promise<Camera[]> {
  const res = await fetch("http://localhost:3001/api/cameras", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Impossible de charger les caméras");
  }

  return res.json();
}

export default async function CamerasPage() {
  const cameras = await getCameras();

  return (
    <main>
      <h1 className="page-title">Nos caméras</h1>

      <div className="products-grid">
        {cameras.map((camera) => (
          <article key={camera._id} className="product-card">
            <img src={camera.imageUrl} alt={camera.name} />
            <h2>{camera.name}</h2>
            <p>{camera.description}</p>
            <p className="product-price">{(camera.price / 100).toFixed(2)} €</p>

            <Link href={`/product/cameras/${camera._id}`} className="product-link">
              Voir le détail
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}