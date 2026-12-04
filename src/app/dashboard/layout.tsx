"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import "./dashboard.css";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="admin-shell d-flex min-vh-100">
      <aside className="admin-sidebar d-none d-lg-flex flex-column">
        <Link href="/dashboard" className="admin-brand d-flex align-items-center gap-3">
          <span className="admin-brand-icon">
            <i className="bi bi-grid-1x2-fill" aria-hidden="true" />
          </span>
          <span>
            <span className="d-block fw-semibold">Admin panel</span>
            <span className="admin-brand-caption">Workspace</span>
          </span>
        </Link>

        <div className="admin-nav-label">MENU</div>
        <nav className="nav flex-column gap-2" aria-label="Main navigation">
          <Link href="/dashboard" className="admin-nav-link active">
            <i className="bi bi-columns-gap" aria-hidden="true" />
            <span>Overview</span>
          </Link>
          <a href="#users" className="admin-nav-link">
            <i className="bi bi-people" aria-hidden="true" />
            <span>Users</span>
          </a>
        </nav>

        <div className="admin-sidebar-footer mt-auto">
          <div className="admin-security-icon">
            <i className="bi bi-shield-check" aria-hidden="true" />
          </div>
          <div className="fw-semibold small">Secure workspace</div>
          <div className="admin-brand-caption">Your admin tools in one place.</div>
        </div>
      </aside>

      <div className="admin-main flex-grow-1">
        <header className="admin-topbar d-flex align-items-center justify-content-between">
          <Link href="/dashboard" className="admin-mobile-brand d-lg-none">
            <i className="bi bi-grid-1x2-fill me-2" aria-hidden="true" />
            Admin panel
          </Link>
          <div className="admin-topbar-section d-none d-lg-flex align-items-center gap-2">
            <span className="text-secondary">Workspace</span>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span className="fw-semibold">Overview</span>
          </div>
          <div className="d-flex align-items-center gap-3 ms-auto">
            <div className="admin-user-label d-flex align-items-center gap-2">
              <span className="admin-avatar">A</span>
              <span className="small fw-semibold">Administrator</span>
            </div>
            <button
              onClick={logout}
              className="btn btn-outline-secondary btn-sm admin-logout"
            >
              <i className="bi bi-box-arrow-right me-2" aria-hidden="true" />
              Logout
            </button>
          </div>
        </header>
        <main className="admin-content container-fluid">{children}</main>
      </div>
    </div>
  );
}