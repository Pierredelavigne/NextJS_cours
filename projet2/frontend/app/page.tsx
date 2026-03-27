import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Bienvenue sur Orinoco</h1>
      <p>Choisis une catégorie :</p>

      <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
        <Link href="/teddies">Voir les nounours</Link>
        <Link href="/cameras">Voir les caméras</Link>
        <Link href="/furniture">Voir les meubles</Link>
      </div>
    </main>
  );
}