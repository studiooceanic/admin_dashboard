import UsersTable from "@/components/UsersTable";

export default function UsersPage() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-section-heading">
        <span className="dashboard-eyebrow text-primary">DIRECTORY</span>
        <h1 className="h2 fw-bold mb-2">Users</h1>
        <p className="text-secondary mb-0">
          Browse the accounts registered in your workspace.
        </p>
      </div>
      <UsersTable />
    </div>
  );
}
