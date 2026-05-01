import React from "react";
import { CartProvider } from "./CartContext";
import Header from "./Header";
import Products from "./Products";
import Cart from "./Cart";

export default function App() {
  return (
    <CartProvider>
      <Header />
      <Products />
      <Cart />
    </CartProvider>
  );
}
