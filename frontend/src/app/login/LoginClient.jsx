"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function LoginClient() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const user = await login(form);
      const redirectTo = sessionStorage.getItem("nami_redirect_from");
      sessionStorage.removeItem("nami_redirect_from");
      router.replace(redirectTo || (user.role === "admin" ? "/admin" : "/dashboard"));
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <main className="auth-page"><div className="auth-visual login-visual"><div><p className="eyebrow">WELCOME BACK</p><h2>Your style,<br />your story.</h2></div></div>
      <div className="auth-form-wrap"><form className="auth-form" onSubmit={submit}><p className="eyebrow">ACCOUNT LOGIN</p><h1>Welcome Back</h1>{error && <div className="alert error">{error}</div>}
        <label>Email Address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
        <label>Password<div className="password-field"><input type={show ? "text" : "password"} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Your password" /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label>
        <button className="button primary auth-submit" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button><p className="auth-switch">New to Nami's? <Link href="/signup">Create an account</Link></p>
      </form></div>
    </main>
  );
}
