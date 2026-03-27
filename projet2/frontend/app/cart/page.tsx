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
    <main>
      <h1 className="page-title">Mon panier</h1>

      {cart.length === 0 ? (
        <div className="detail-card">
          <p>Ton panier est vide.</p>
          <div className="action-row">
            <Link href="/" className="product-link">
              Retour à l’accueil
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="cart-grid">
            {cart.map((item, index) => (
              <article
                key={`${item._id}-${item.selectedOption}-${index}`}
                className="cart-card"
              >
                <img src={item.imageUrl} alt={item.name} />
                <h2>{item.name}</h2>
                <p>Catégorie : {item.category}</p>
                <p>Option : {item.selectedOption || "Aucune"}</p>
                <p>Quantité : {item.quantity}</p>
                <p>Prix unitaire : {(item.price / 100).toFixed(2)} €</p>
                <p>Sous-total : {((item.price * item.quantity) / 100).toFixed(2)} €</p>

                <div className="action-row">
                  <button
                    onClick={() => removeFromCart(index)}
                    className="button-danger"
                  >
                    Supprimer
                  </button>
                </div>
              </article>
            ))}
          </div>

          <h2 className="cart-total">Total : {(total / 100).toFixed(2)} €</h2>

          <div className="action-row">
            <button onClick={clearCart} className="button-soft">
              Vider le panier
            </button>

            <Link href="/checkout" className="checkout-link product-link">
              Passer la commande
            </Link>
          </div>
        </>
      )}
    </main>
  );
}