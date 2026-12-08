"use client";

import { ShoppingBag } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { useAuth } from "@/context/AuthContext";

export default function UserDashboardClient() {
  const { user } = useAuth();
  return (
    <main className="dashboard-layout"><Sidebar />
      <section className="dashboard-main"><div className="dashboard-header"><div><p className="eyebrow">MY ACCOUNT</p><h1>Welcome, {user?.fullName?.split(" ")[0]}</h1></div></div>
        <div className="account-grid"><article className="account-card"><p className="eyebrow">ACCOUNT DETAILS</p><h2>{user?.fullName}</h2><dl><div><dt>Email</dt><dd>{user?.email}</dd></div><div><dt>Role</dt><dd><span className="role-badge">{user?.role}</span></dd></div><div><dt>Member since</dt><dd>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Today"}</dd></div></dl></article>
          <article className="welcome-card"><ShoppingBag /><h2>Discover your next favourite</h2><p>Explore our latest thoughtfully curated pieces.</p><a className="button light" href="/shop">Go to Shop</a></article></div>
      </section>
    </main>
  );
}
