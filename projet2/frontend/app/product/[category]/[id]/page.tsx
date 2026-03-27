import AddToCartButton from "@/app/components/AddToCartButton";

type Product = {
  _id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  colors?: string[];
  lenses?: string[];
  varnish?: string[];
};

async function getProduct(category: string, id: string): Promise<Product> {
  const res = await fetch(`http://localhost:3001/api/${category}/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Produit introuvable");
  }

  return res.json();
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}) {
  const { category, id } = await params;
  const product = await getProduct(category, id);

  const options = product.colors || product.lenses || product.varnish || [];

  return (
    <main style={{ padding: "2rem" }}>
      <h1>{product.name}</h1>

      <img
        src={product.imageUrl}
        alt={product.name}
        width={320}
        style={{ borderRadius: "12px" }}
      />

      <p style={{ marginTop: "1rem" }}>{product.description}</p>
      <p style={{ fontWeight: "bold" }}>{(product.price / 100).toFixed(2)} €</p>

      {options.length > 0 && (
        <>
          <h2>Options disponibles</h2>
          <ul>
            {options.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        </>
      )}

      <AddToCartButton
        product={{
          _id: product._id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
          category,
          options,
        }}
      />
    </main>
  );
}