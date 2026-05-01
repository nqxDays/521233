import React, { useContext } from "react";
import { CartContext } from "./CartContext";

export default function Header() {
  const { cart } = useContext(CartContext);

  return (
    <div style={{ padding: 10, background: "#ddd" }}>
      🛒 Товарів в корзині: {cart.length}
    </div>
  );
}
