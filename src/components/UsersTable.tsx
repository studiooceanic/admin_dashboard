export default function UsersTable() {
  return (
    <div className="dashboard-table-card">
      <div className="dashboard-table-heading d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
        <div>
          <h2 className="h5 mb-1">User directory</h2>
          <p className="small text-secondary mb-0">
            Review and manage registered accounts.
          </p>
        </div>
        <span className="badge rounded-pill text-bg-light border">
          <i className="bi bi-person-lines-fill me-2" aria-hidden="true" />
          Accounts
        </span>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Role</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4}>
                <div className="dashboard-empty-state text-center">
                  <div className="dashboard-empty-icon">
                    <i className="bi bi-person-plus" aria-hidden="true" />
                  </div>
                  <h3 className="h6 mb-2">No users to display</h3>
                  <p className="small text-secondary mb-0">
                    User accounts will appear here when available.
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
