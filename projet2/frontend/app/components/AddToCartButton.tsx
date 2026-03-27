"use client";

import { useState } from "react";

type Product = {
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  options?: string[];
};

type CartItem = {
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  selectedOption: string;
  quantity: number;
};

export default function AddToCartButton({
  product,
}: {
  product: Product;
}) {
  const [selectedOption, setSelectedOption] = useState(product.options?.[0] || "");

  const handleAddToCart = () => {
    const existingCart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingItemIndex = existingCart.findIndex(
      (item) =>
        item._id === product._id &&
        item.category === product.category &&
        item.selectedOption === selectedOption
    );

    if (existingItemIndex !== -1) {
      existingCart[existingItemIndex].quantity += 1;
    } else {
      existingCart.push({
        _id: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        category: product.category,
        selectedOption,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    alert("Produit ajouté au panier");
  };

  return (
    <div className="spaced-top">
      {product.options && product.options.length > 0 && (
        <div className="spaced-top">
          <label htmlFor="option" className="muted-text">
            Choisir une option :
          </label>
          <select
            id="option"
            className="select-input spaced-top"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
          >
            {product.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="action-row">
        <button onClick={handleAddToCart} className="primary-btn">
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}