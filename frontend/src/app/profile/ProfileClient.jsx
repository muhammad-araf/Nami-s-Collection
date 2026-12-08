"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import api from "@/services/api";
import { useAuth } from "@/context/AuthContext";

export default function ProfileClient() {
  const { user, setUser } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => { setFullName(user?.fullName || ""); setEmail(user?.email || ""); }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    setMessage(""); setError("");
    try {
      const body = { fullName, email };
      if (password) body.password = password;
      const { data } = await api.put(`/users/${user.id}`, body);
      setUser({ ...data.user, id: data.user._id || data.user.id });
      setPassword("");
      setMessage("Profile updated successfully");
    } catch (err) { setError(err.response?.data?.message || "Unable to update profile"); }
  };

  return (
    <main className="dashboard-layout"><Sidebar isAdmin={user?.role === "admin"} />
      <section className="dashboard-main"><div className="dashboard-header"><div><p className="eyebrow">PERSONAL SETTINGS</p><h1>My Profile</h1></div></div>
        <form className="profile-form" onSubmit={submit}>{message && <div className="alert success">{message}</div>}{error && <div className="alert error">{error}</div>}<label>Full Name<input value={fullName} onChange={e => setFullName(e.target.value)} required /></label><label>Email Address<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label><label>New Password <small>(leave blank to keep current)</small><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" /></label><button className="button primary" type="submit">Save Changes</button></form>
      </section>
    </main>
  );
}
