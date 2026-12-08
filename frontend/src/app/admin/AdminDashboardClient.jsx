"use client";

import { useEffect, useState } from "react";
import { Search, Pencil, Trash2, Users, UserCheck, ShieldCheck } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import api from "@/services/api";
import { useAuth } from "@/context/AuthContext";

export default function AdminDashboardClient() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const loadUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/users");
      setUsers(data.users);
    } catch (err) { setError(err.response?.data?.message || "Unable to load users"); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadUsers(); }, []);

  const deleteUser = async (target) => {
    if (!window.confirm(`Delete ${target.fullName}? This action cannot be undone.`)) return;
    try {
      await api.delete(`/users/${target._id}`);
      setSuccess("User deleted successfully");
      setError("");
      loadUsers();
    } catch (err) { setError(err.response?.data?.message || "Unable to delete user"); }
  };

  const changeRole = async (target, role) => {
    try {
      await api.put(`/users/${target._id}`, { role });
      setSuccess("User role updated");
      setError("");
      loadUsers();
    } catch (err) { setError(err.response?.data?.message || "Unable to update role"); }
  };

  const filtered = users.filter(u =>
    u.fullName.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="dashboard-layout"><Sidebar isAdmin />
      <section className="dashboard-main"><div className="dashboard-header"><div><p className="eyebrow">ADMIN DASHBOARD</p><h1>Welcome, {user?.fullName?.split(" ")[0]}</h1></div></div>
        {error && <div className="alert error">{error}</div>}{success && <div className="alert success">{success}</div>}
        <div className="summary-grid"><article><div className="summary-icon"><Users /></div><div><p>Total Users</p><strong>{users.length}</strong></div></article><article><div className="summary-icon sage"><UserCheck /></div><div><p>Customers</p><strong>{users.filter(u => u.role === "user").length}</strong></div></article><article><div className="summary-icon rose"><ShieldCheck /></div><div><p>Administrators</p><strong>{users.filter(u => u.role === "admin").length}</strong></div></article></div>
        <div className="table-card"><div className="table-toolbar"><h2>Registered Users</h2><label className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or email" /></label></div>
          {loading ? <p className="table-state">Loading users...</p> : <div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Registered</th><th>Actions</th></tr></thead><tbody>{filtered.map(u => <tr key={u._id}><td><strong>{u.fullName}</strong></td><td>{u.email}</td><td><select className="role-select" value={u.role} onChange={e => changeRole(u, e.target.value)} disabled={u._id === user.id}><option value="user">user</option><option value="admin">admin</option></select></td><td>{new Date(u.createdAt).toLocaleDateString()}</td><td><button className="table-action" title="Edit role" onClick={() => document.querySelector(".role-select")?.focus()}><Pencil size={16} /></button><button className="table-action danger" title="Delete user" onClick={() => deleteUser(u)} disabled={u._id === user.id}><Trash2 size={16} /></button></td></tr>)}</tbody></table></div>}
        </div>
      </section>
    </main>
  );
}
