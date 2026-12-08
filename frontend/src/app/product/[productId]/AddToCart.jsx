"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function AddToCart({ product }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const addItem = () => {
    addToCart(product, quantity);
    router.push("/cart");
  };

  return (
    <>
      <div className="quantity-control">
        <span>Quantity</span>
        <div><button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={15} /></button><b>{quantity}</b><button aria-label="Increase quantity" onClick={() => setQuantity(Math.min(10, quantity + 1))}><Plus size={15} /></button></div>
      </div>
      <button className="button primary detail-add" onClick={addItem}><ShoppingBag size={17} /> Add to Cart</button>
    </>
  );
}
