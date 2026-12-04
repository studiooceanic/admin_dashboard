"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getDashboardSummary,
  type DashboardSummary,
} from "@/lib/mock-api";

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getDashboardSummary()
      .then((result) => {
        if (active) setSummary(result);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load dashboard data.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="dashboard-page">
      <section className="dashboard-welcome d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-4">
        <div>
          <span className="dashboard-eyebrow">ADMINISTRATION</span>
          <h1 className="dashboard-title">Dashboard overview</h1>
          <p className="dashboard-description mb-0">
            Manage your workspace and keep your user directory organized.
          </p>
        </div>
        <div className="dashboard-welcome-decoration" aria-hidden="true">
          <i className="bi bi-grid-1x2-fill" />
        </div>
      </section>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="dashboard-section-heading d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-2">
        <div>
          <h2 className="h5 mb-1">Workspace overview</h2>
          <p className="text-secondary small mb-0">
            Choose an area to manage.
          </p>
        </div>
      </div>

      <div className="d-flex flex-wrap gap-3 mb-4">
        {/* <div className="col-md-6">
          <Link href="/dashboard/users" className="dashboard-link-card">
            <article className="dashboard-info-card h-100">
              <div className="dashboard-card-icon dashboard-card-icon-blue">
                <i className="bi bi-people" aria-hidden="true" />
              </div>
              <div className="d-flex align-items-start justify-content-between gap-3">
                <div>
                  <h3 className="h5 mb-2">Users</h3>
                  <div className="dashboard-summary-count">
                    {summary ? summary.users : "—"}
                  </div>
                  <p className="small text-secondary mb-0">
                    Browse the registered accounts in your workspace.
                  </p>
                </div>
                <i className="bi bi-arrow-up-right dashboard-card-arrow" aria-hidden="true" />
              </div>
            </article>
          </Link>
        </div> */}
        <div className="col-md-6">
          <Link href="/dashboard/products" className="dashboard-link-card">
            <article className="dashboard-info-card h-100">
              <div className="dashboard-card-icon dashboard-card-icon-green">
                <i className="bi bi-box-seam" aria-hidden="true" />
              </div>
              <div className="d-flex align-items-start justify-content-between gap-3">
                <div>
                  <h3 className="h5 mb-2">Products</h3>
                  <div className="dashboard-summary-count">
                    {summary ? summary.products : "—"}
                  </div>
                  <p className="small text-secondary mb-0">
                    Add products, update details, and manage your catalog.
                  </p>
                </div>
                <i className="bi bi-arrow-up-right dashboard-card-arrow" aria-hidden="true" />
              </div>
            </article>
          </Link>
        </div>
      </div>
    </div>
  );
}
