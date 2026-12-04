"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login, signup } from "@/lib/mock-api";
import "./auth.css";

function Asterisk({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5" />
    </svg>
  );
}

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isSignup = mode === "signup";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isSignup) {
        await signup(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
      router.push("/dashboard");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to complete the request.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* LEFT: gradient panel */}
        <aside className="auth-visual d-none d-md-flex">
          <Asterisk className="auth-visual-logo" />
          <div className="auth-visual-text">
            <p className="auth-visual-kicker">You can easily</p>
            <h2 className="auth-visual-title">
              Get access your personal hub for clarity and productivity
            </h2>
          </div>
        </aside>

        {/* RIGHT: form */}
        <main className="auth-form-side">
          <form onSubmit={handleSubmit} className="auth-form">
            <Asterisk className="auth-brand" />
            <h1 className="auth-title">
              {isSignup ? "Create an account" : "Welcome back"}
            </h1>
            <p className="auth-subtitle">
              Access your Products, Categories, and Menus anytime, anywhere - and
              keep everything flowing in one place.
            </p>

            {error && (
              <div className="alert alert-danger py-2 small rounded-3" role="alert">
                {error}
              </div>
            )}

            {isSignup && (
              <div className="mb-3">
                <label htmlFor="name" className="auth-label">Your name</label>
                <input
                  id="name"
                  type="text"
                  className="form-control auth-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
            )}

            <div className="mb-3">
              <label htmlFor="email" className="auth-label">Your email</label>
              <input
                id="email"
                type="email"
                className="form-control auth-input"
                placeholder="name@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="auth-label">Password</label>
              <div className="auth-password">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="form-control auth-input"
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="auth-eye"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {showPassword ? (
                      <>
                        <path d="M17.94 17.94A10.9 10.9 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A10.9 10.9 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <path d="M1 1l22 22" />
                      </>
                    ) : (
                      <>
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn auth-submit w-100">
              {loading ? "Please wait..." : isSignup ? "Get started" : "Log in"}
            </button>

            <div className="auth-divider">
              <span>or continue with</span>
            </div>

            <div className="auth-socials d-flex justify-content-center">
              {/* <button type="button" className="auth-social" aria-label="Continue with Behance">
                <span className="fw-bold">Bē</span>
              </button> */}
              <button type="button" className="auth-social" aria-label="Continue with Google">
                <svg width="18" height="18" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
                  <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
                  <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
                </svg>
              </button>
              <button type="button" className="auth-social" aria-label="Continue with Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="12" fill="#1877F2" />
                  <path fill="#fff" d="M13.3 19v-6.2h2.1l.3-2.5h-2.4V8.7c0-.7.2-1.2 1.2-1.2h1.3V5.3c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.8H8.6v2.5h2.1V19h2.6z" />
                </svg>
              </button>
            </div>

            <p className="auth-switch">
              {isSignup ? (
                <>Already have an account? <Link href="/login">Log in</Link></>
              ) : (
                <>Don&apos;t have an account? <Link href="/signup">Sign up</Link></>
              )}
            </p>
          </form>
        </main>
      </div>
    </div>
  );
}
