import React, { useContext } from "react";
import { CartContext } from "./CartContext";

const products = [
  { id: 1, name: "Телефон" },
  { id: 2, name: "Ноутбук" },
  { id: 3, name: "Навушники" },
];

export default function Products() {
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      <h2>Товари</h2>
      {products.map((p) => (
        <div key={p.id}>
          {p.name}
          <button onClick={() => addToCart(p)}>Додати</button>
        </div>
      ))}
    </div>
  );
}
