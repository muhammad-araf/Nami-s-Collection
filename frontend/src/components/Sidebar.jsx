"use client";

import { LayoutDashboard, UserRound, ShoppingBag, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar({ isAdmin = false }) {
  const router = useRouter();
  const { logout } = useAuth();
  const handleLogout = async () => { await logout(); router.push("/"); };
  return (
    <aside className="sidebar">
      <div className="brand sidebar-brand"><span>NAMI'S</span><small>COLLECTION</small></div>
      <nav>
        <button className="active" onClick={() => router.push(isAdmin ? "/admin" : "/dashboard")}><LayoutDashboard /> <span>Dashboard</span></button>
        <button onClick={() => router.push("/profile")}><UserRound /> <span>My Profile</span></button>
        <button onClick={() => router.push("/shop")}><ShoppingBag /> <span>Shop</span></button>
      </nav>
      <button className="logout-button" onClick={handleLogout}><LogOut /> <span>Logout</span></button>
    </aside>
  );
}
