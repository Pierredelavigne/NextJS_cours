"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type CartItem = {
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  selectedOption: string;
  quantity: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
  }, []);

  const removeFromCart = (indexToRemove: number) => {
    const updatedCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Mon panier</h1>

      {cart.length === 0 ? (
        <div style={{ marginTop: "2rem" }}>
          <p>Ton panier est vide.</p>
          <Link href="/">Retour à l’accueil</Link>
        </div>
      ) : (
        <>
          <div style={{ display: "grid", gap: "1rem", marginTop: "2rem" }}>
            {cart.map((item, index) => (
              <div
                key={`${item._id}-${item.selectedOption}-${index}`}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "12px",
                  padding: "1rem",
                }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  width={180}
                  style={{ borderRadius: "8px" }}
                />

                <h2>{item.name}</h2>
                <p>Catégorie : {item.category}</p>
                <p>Option : {item.selectedOption || "Aucune"}</p>
                <p>Quantité : {item.quantity}</p>
                <p>Prix unitaire : {(item.price / 100).toFixed(2)} €</p>
                <p>Sous-total : {((item.price * item.quantity) / 100).toFixed(2)} €</p>

                <button
                  onClick={() => removeFromCart(index)}
                  style={{
                    marginTop: "1rem",
                    padding: "0.6rem 1rem",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>

          <h2 style={{ marginTop: "2rem" }}>
            Total : {(total / 100).toFixed(2)} €
          </h2>

          <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
            <button
              onClick={clearCart}
              style={{
                padding: "0.8rem 1.2rem",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Vider le panier
            </button>

            <Link
              href="/checkout"
              style={{
                padding: "0.8rem 1.2rem",
                borderRadius: "8px",
                textDecoration: "none",
                border: "1px solid #ccc",
              }}
            >
              Passer la commande
            </Link>
          </div>
        </>
      )}
    </main>
  );
}