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
    <main style={{ padding: "2rem" }}>
      <h1>Nos caméras</h1>

      <div style={{ display: "grid", gap: "1.5rem", marginTop: "2rem" }}>
        {cameras.map((camera) => (
          <div
            key={camera._id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "12px",
              padding: "1rem",
            }}
          >
            <img
              src={camera.imageUrl}
              alt={camera.name}
              width={220}
              style={{ borderRadius: "8px" }}
            />
            <h2>{camera.name}</h2>
            <p>{camera.description}</p>
            <p>{(camera.price / 100).toFixed(2)} €</p>

            <Link href={`/product/cameras/${camera._id}`}>
              Voir le détail
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}