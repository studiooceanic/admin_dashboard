"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) return setError(data.error || "Something went wrong");
    router.push("/dashboard");
    router.refresh();
  }

  return (
  <div className="min-vh-100 d-flex align-items-center justify-content-center bg-[#fff] px-3">

    <form
      onSubmit={handleSubmit}
      className="login-box w-100 bg-white p-4 p-md-5 rounded-4 shadow"
      style={{ maxWidth: "400px" }}
    >

      <h1 className="heading-text h3 fw-bold text-center mb-4">
        {isSignup ? "Create account" : "Welcome back"}
      </h1>

      {error && (
        <div className="alert alert-danger py-2 small login-form-error rounded-3" role="alert">
          {error}
        </div>
      )}

      {isSignup && (
        <div className="mb-3 login-form-email">
          <input
            type="text"
            className="form-control py-2"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
      )}

      <div className="mb-3 login-form-email">
        <input
          type="email"
          className="form-control py-2"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
      </div>

      <div className="mb-4 login-form-password">
        <input
          type="password"
          className="form-control py-2"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
          minLength={6}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn-dark w-100 py-2 login-form-btn"
      >
        {loading ? "Please wait..." : isSignup ? "Sign up" : "Log in"}
      </button>

      <p className="login-form-text small text-center text-secondary mt-4 mb-0">
        {isSignup ? "Already have an account? " : "New here? "}

        <Link
          href={isSignup ? "/login" : "/signup"}
          className="text-primary text-decoration-underline login-form-link"
        >
          {isSignup ? "Log in" : "Sign up"}
        </Link>
      </p>

    </form>
  </div>
);
}