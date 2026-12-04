import UsersTable from "@/components/UsersTable";

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <section className="dashboard-welcome d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-4">
        <div>
          <span className="dashboard-eyebrow">ADMINISTRATION</span>
          <h1 className="dashboard-title">Good morning</h1>
          <p className="dashboard-description mb-0">
            Manage your workspace and keep your user directory organized.
          </p>
        </div>
        <a href="#users" className="btn btn-light dashboard-welcome-action">
          <i className="bi bi-people me-2" aria-hidden="true" />
          View users
          <i className="bi bi-arrow-up-right ms-3" aria-hidden="true" />
        </a>
        <div className="dashboard-welcome-decoration" aria-hidden="true">
          <i className="bi bi-grid-1x2-fill" />
        </div>
      </section>

      <div className="dashboard-section-heading d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-2">
        <div>
          <h2 className="h5 mb-1">Workspace overview</h2>
          <p className="text-secondary small mb-0">
            Your administration tools at a glance.
          </p>
        </div>
        <span className="dashboard-date">
          <i className="bi bi-calendar3 me-2" aria-hidden="true" />
          Admin workspace
        </span>
      </div>

      <div className="row g-3 g-xl-4 mb-4">
        <div className="col-md-4">
          <article className="dashboard-info-card h-100">
            <div className="dashboard-card-icon dashboard-card-icon-blue">
              <i className="bi bi-people" aria-hidden="true" />
            </div>
            <h3 className="h6 mb-2">User directory</h3>
            <p className="small text-secondary mb-0">
              Review the accounts in your workspace from one place.
            </p>
          </article>
        </div>
        <div className="col-md-4">
          <article className="dashboard-info-card h-100">
            <div className="dashboard-card-icon dashboard-card-icon-violet">
              <i className="bi bi-shield-lock" aria-hidden="true" />
            </div>
            <h3 className="h6 mb-2">Protected access</h3>
            <p className="small text-secondary mb-0">
              Dashboard pages are reserved for authenticated users.
            </p>
          </article>
        </div>
        <div className="col-md-4">
          <article className="dashboard-info-card h-100">
            <div className="dashboard-card-icon dashboard-card-icon-green">
              <i className="bi bi-sliders" aria-hidden="true" />
            </div>
            <h3 className="h6 mb-2">Simple management</h3>
            <p className="small text-secondary mb-0">
              Navigate the key administration tools with ease.
            </p>
          </article>
        </div>
      </div>

      <section id="users" className="dashboard-users-section">
        <UsersTable />
      </section>
    </div>
  );
}
