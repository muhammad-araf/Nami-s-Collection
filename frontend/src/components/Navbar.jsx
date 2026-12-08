"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, UserRound, ShoppingBag } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

function NavLink({ href, end = false, onClick, children }) {
  const pathname = usePathname();
  const active = end ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} className={active ? "active" : undefined} onClick={onClick}>
      {children}
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <header className="navbar">
      <Link className="brand" href="/" onClick={() => setOpen(false)}>
        <span>NAMI'S</span><small>COLLECTION</small>
      </Link>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        <NavLink href="/" end onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink href="/shop" onClick={() => setOpen(false)}>Shop</NavLink>
        <NavLink href="/about" onClick={() => setOpen(false)}>About</NavLink>
        <NavLink href="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
      </nav>
      <div className="nav-actions">
        <Link className="cart-nav" href="/cart" aria-label={`Cart with ${itemCount} items`}>
          <ShoppingBag size={19} /><span>Cart</span><b>{itemCount}</b>
        </Link>
        {user ? (
          <>
            <button className="icon-button" title="Dashboard" onClick={() => router.push(user.role === "admin" ? "/admin" : "/dashboard")}>
              <UserRound size={18} />
            </button>
            <button className="button ghost small" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="button ghost small" href="/login">Login</Link>
            <Link className="button primary small" href="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </header>
  );
}
