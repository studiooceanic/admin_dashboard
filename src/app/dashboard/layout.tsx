"use client";

import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { logout as logoutFromMockApi } from "@/lib/mock-api";
import "./dashboard.css";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const currentSection = pathname.startsWith("/dashboard/products")
    ? "Products"
    : pathname.startsWith("/dashboard/users")
      ? "Users"
      : pathname.startsWith("/dashboard/inquiries")
        ? "Inquiries"
        : pathname.startsWith("/dashboard/categories")
          ? "Categories"
          : "Overview";

  async function logout() {
    await logoutFromMockApi();
    router.push("/login");
  }

  return (
    <div className="admin-shell d-flex min-vh-100">
      <aside className="admin-sidebar d-none d-lg-flex flex-column">
        <Link href="/dashboard" className="admin-brand d-flex align-items-center gap-2">
          <span className="admin-brand-icon">
            <i className="bi bi-infinity" aria-hidden="true" />
          </span>
          <span>
            <span className="d-block fw-semibold">Admin panel</span>
            <span className="admin-brand-caption">CONTROL CENTER</span>
          </span>
        </Link>

        <div className="admin-nav-label">MAIN MENU</div>
        <nav className="nav flex-column gap-2" aria-label="Main navigation">
          <Link
            href="/dashboard"
            className={`admin-nav-link ${pathname === "/dashboard" ? "active" : ""}`}
            aria-current={pathname === "/dashboard" ? "page" : undefined}
          >
            <i className="bi bi-columns-gap" aria-hidden="true" />
            <span>Overview</span>
          </Link>
          <Link
            href="/dashboard/users"
            className={`admin-nav-link ${pathname.startsWith("/dashboard/users") ? "active" : ""}`}
            aria-current={pathname.startsWith("/dashboard/users") ? "page" : undefined}
          >
            <i className="bi bi-people" aria-hidden="true" />
            <span>Users</span>
          </Link>
          <Link
            href="/dashboard/products"
            className={`admin-nav-link ${pathname.startsWith("/dashboard/products") ? "active" : ""}`}
            aria-current={pathname.startsWith("/dashboard/products") ? "page" : undefined}
          >
            <i className="bi bi-box-seam" aria-hidden="true" />
            <span>Products</span>
          </Link>
          <Link
            href="/dashboard/inquiries"
            className={`admin-nav-link ${pathname.startsWith("/dashboard/inquiries") ? "active" : ""}`}
            aria-current={pathname.startsWith("/dashboard/inquiries") ? "page" : undefined}
          >
            <i className="bi bi-envelope" aria-hidden="true" />
            <span>Inquiries</span>
          </Link>
          <Link
            href="/dashboard/categories"
            className={`admin-nav-link ${pathname.startsWith("/dashboard/categories") ? "active" : ""}`}
            aria-current={pathname.startsWith("/dashboard/categories") ? "page" : undefined}
          >
            <i className="bi bi-folder" aria-hidden="true" />
            <span>Categories</span>
          </Link>
        </nav>

        <div className="admin-sidebar-footer mt-auto">
          <div className="admin-security-icon">
            <i className="bi bi-shield-check" aria-hidden="true" />
          </div>
          <div>
            <div className="fw-semibold small">Secure workspace</div>
            <div className="admin-brand-caption">Admin access is protected</div>
          </div>
        </div>
      </aside>

      <div className="admin-main flex-grow-1">
        <header className="admin-topbar d-flex align-items-center justify-content-between">
          <Link href="/dashboard" className="admin-mobile-brand d-lg-none">
            <Image src="/zarvya-logo.webp" alt="Zarvya" width={100} height={40} />
          </Link>
          <div className="admin-topbar-section d-none d-lg-flex align-items-center gap-2">
            <span className="text-secondary">Workspace</span>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span className="fw-semibold">{currentSection}</span>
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
        <div className="admin-content-wrapper">
          <nav className="admin-mobile-nav d-lg-none" aria-label="Main navigation">
            <Link
              href="/dashboard"
              className={`admin-mobile-nav-link ${pathname === "/dashboard" ? "active" : ""}`}
              aria-current={pathname === "/dashboard" ? "page" : undefined}
            >
              <i className="bi bi-columns-gap" aria-hidden="true" />
              Overview
            </Link>
            <Link
              href="/dashboard/users"
              className={`admin-mobile-nav-link ${pathname.startsWith("/dashboard/users") ? "active" : ""}`}
              aria-current={pathname.startsWith("/dashboard/users") ? "page" : undefined}
            >
              <i className="bi bi-people" aria-hidden="true" />
              Users
            </Link>
            <Link
              href="/dashboard/products"
              className={`admin-mobile-nav-link ${pathname.startsWith("/dashboard/products") ? "active" : ""}`}
              aria-current={pathname.startsWith("/dashboard/products") ? "page" : undefined}
            >
              <i className="bi bi-box-seam" aria-hidden="true" />
              Products
            </Link>
            <Link
              href="/dashboard/inquiries"
              className={`admin-mobile-nav-link ${pathname.startsWith("/dashboard/inquiries") ? "active" : ""}`}
              aria-current={pathname.startsWith("/dashboard/inquiries") ? "page" : undefined}
            >
              <i className="bi bi-envelope" aria-hidden="true" />
              Inquiries
            </Link>
            <Link
              href="/dashboard/categories"
              className={`admin-mobile-nav-link ${pathname.startsWith("/dashboard/categories") ? "active" : ""}`}
              aria-current={pathname.startsWith("/dashboard/categories") ? "page" : undefined}
            >
              <i className="bi bi-folder" aria-hidden="true" />
              Categories
            </Link>
          </nav>
          <main className="admin-content container-fluid">{children}</main>
        </div>
      </div>
    </div>
  );
}