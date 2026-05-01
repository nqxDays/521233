import React, { useContext } from "react";
import { CartContext } from "./CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div>
      <h2>Корзина</h2>
      {cart.length === 0 && <p>Порожньо</p>}

      {cart.map((item, index) => (
        <div key={index}>
          {item.name}
          <button onClick={() => removeFromCart(index)}>❌</button>
        </div>
      ))}
    </div>
  );
}
