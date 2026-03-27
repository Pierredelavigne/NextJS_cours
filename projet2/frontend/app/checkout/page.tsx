"use client";

import { useState } from "react";

export default function CheckoutPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Commande envoyée :", form);
    alert("Commande simulée envoyée !");
  };

  return (
    <main>
      <h1 className="page-title">Passer la commande</h1>

      <div className="checkout-card">
        <p className="muted-text">
          Renseigne tes informations pour finaliser ta commande.
        </p>

        <form onSubmit={handleSubmit} className="form-grid">
          <input
            type="text"
            name="firstName"
            placeholder="Prénom"
            value={form.firstName}
            onChange={handleChange}
            required
            className="text-input"
          />

          <input
            type="text"
            name="lastName"
            placeholder="Nom"
            value={form.lastName}
            onChange={handleChange}
            required
            className="text-input"
          />

          <input
            type="text"
            name="address"
            placeholder="Adresse"
            value={form.address}
            onChange={handleChange}
            required
            className="text-input"
          />

          <input
            type="text"
            name="city"
            placeholder="Ville"
            value={form.city}
            onChange={handleChange}
            required
            className="text-input"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="text-input"
          />

          <button type="submit" className="primary-btn">
            Confirmer la commande
          </button>
        </form>
      </div>
    </main>
  );
}