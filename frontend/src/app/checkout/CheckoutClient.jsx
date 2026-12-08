"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import api from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { setLastOrder } from "@/lib/orderStore";

export default function CheckoutClient() {
  const { user } = useAuth();
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    postalCode: ""
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 11) : value });
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await api.post("/orders", {
        items: items.map((item) => ({ productId: item.id, quantity: item.quantity })),
        shipping: form
      });
      clearCart();
      setLastOrder(data.order);
      router.replace("/order-confirmation");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't place your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!items.length) {
    return <main className="empty-state"><p className="eyebrow">CHECKOUT</p><h1>Your cart is empty.</h1><Link className="button primary" href="/shop">Browse the collection</Link></main>;
  }

  return (
    <main className="checkout-page">
      <section className="page-banner"><p className="eyebrow">ALMOST YOURS</p><h1>Delivery & Checkout</h1></section>
      <section className="checkout-content">
        <form className="checkout-form" onSubmit={submit}>
          <Link className="back-link" href="/cart"><ArrowLeft size={16} /> Return to cart</Link>
          <div className="checkout-title"><span>1</span><h2>Delivery details</h2></div>
          {error && <div className="alert error">{error}</div>}
          <div className="form-grid">
            <label>Full name<input name="fullName" value={form.fullName} onChange={update} autoComplete="name" required /></label>
            <label>Email address<input name="email" type="email" value={form.email} onChange={update} autoComplete="email" required /></label>
            <label>Phone number <small>Enter exactly 11 digits, e.g. 03001234567</small><input name="phone" type="tel" inputMode="numeric" pattern="[0-9]{11}" minLength={11} maxLength={11} title="Enter exactly 11 digits" value={form.phone} onChange={update} autoComplete="tel" required /></label>
            <label>City<input name="city" value={form.city} onChange={update} autoComplete="address-level2" required /></label>
            <label className="full-width">Street address<input name="address" value={form.address} onChange={update} autoComplete="street-address" required /></label>
            <label>Postal code<input name="postalCode" value={form.postalCode} onChange={update} autoComplete="postal-code" required /></label>
          </div>
          <div className="checkout-title payment-heading"><span>2</span><h2>Payment method</h2></div>
          <div className="payment-option"><span className="payment-radio" /><div><strong>Cash on delivery</strong><small>Pay when your order arrives</small></div></div>
          <button className="button primary place-order" disabled={submitting}>{submitting ? "Placing your order..." : `Place Order · PKR ${subtotal.toLocaleString()}`}</button>
          <p className="secure-note"><LockKeyhole size={14} /> Your order will be securely recorded to your account.</p>
        </form>
        <aside className="checkout-summary"><p className="eyebrow">YOUR ORDER</p>
          {items.map((item) => <div className="checkout-line" key={item.id}><Image src={item.image} alt="" width={55} height={65} /><span>{item.name}<small>Qty {item.quantity}</small></span><strong>PKR {(item.price * item.quantity).toLocaleString()}</strong></div>)}
          <div className="checkout-total"><span>Total</span><strong>PKR {subtotal.toLocaleString()}</strong></div>
        </aside>
      </section>
    </main>
  );
}
