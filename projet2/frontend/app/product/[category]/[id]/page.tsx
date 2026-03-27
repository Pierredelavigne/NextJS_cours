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
    <main>
      <h1 className="page-title">{product.name}</h1>

      <div className="detail-wrapper">
        <article className="detail-card">
          <img src={product.imageUrl} alt={product.name} />

          <p>{product.description}</p>
          <p className="detail-price">{(product.price / 100).toFixed(2)} €</p>

          {options.length > 0 && (
            <>
              <h2 className="spaced-top">Options disponibles</h2>
              <ul className="options-list">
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
        </article>
      </div>
    </main>
  );
}