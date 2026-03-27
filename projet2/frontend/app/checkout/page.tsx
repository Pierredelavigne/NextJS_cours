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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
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
    <main style={{ padding: "2rem" }}>
      <h1>Passer la commande</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "1rem",
          maxWidth: "400px",
          marginTop: "2rem",
        }}
      >
        <input
          type="text"
          name="firstName"
          placeholder="Prénom"
          value={form.firstName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="lastName"
          placeholder="Nom"
          value={form.lastName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Adresse"
          value={form.address}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="city"
          placeholder="Ville"
          value={form.city}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          style={{
            padding: "0.8rem 1.2rem",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Confirmer la commande
        </button>
      </form>
    </main>
  );
}