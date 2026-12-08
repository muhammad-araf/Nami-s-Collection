"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import api from "@/services/api";

export default function SignupClient() {
  const [form, setForm] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.fullName.trim()) return setError("Full name is required");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError("Enter a valid email address");
    if (form.password.length < 8) return setError("Password must be at least 8 characters");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match");
    setLoading(true);
    try {
      await api.post("/auth/register", form);
      router.push("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally { setLoading(false); }
  };

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <main className="auth-page"><div className="auth-visual"><div><p className="eyebrow">WELCOME TO NAMI'S</p><h2>Style that feels<br />like you.</h2></div></div>
      <div className="auth-form-wrap"><form className="auth-form" onSubmit={submit}><p className="eyebrow">CREATE YOUR ACCOUNT</p><h1>Join Nami's</h1>{error && <div className="alert error">{error}</div>}
        <label>Full Name<input name="fullName" value={form.fullName} onChange={change} placeholder="Your full name" /></label>
        <label>Email Address<input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" /></label>
        <label>Password<div className="password-field"><input name="password" type={show ? "text" : "password"} value={form.password} onChange={change} placeholder="At least 8 characters" /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label>
        <label>Confirm Password<input name="confirmPassword" type="password" value={form.confirmPassword} onChange={change} placeholder="Repeat your password" /></label>
        <button className="button primary auth-submit" disabled={loading}>{loading ? "Creating account..." : "Create Account"}</button><p className="auth-switch">Already have an account? <Link href="/login">Log in</Link></p>
      </form></div>
    </main>
  );
}
