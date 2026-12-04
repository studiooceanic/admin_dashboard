 import InquiriesTable from "@/components/InquiriesTable";
 
 export default function InquiriesPage() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-section-heading">
        <span className="dashboard-eyebrow text-primary">Inquiries</span>
        <h1 className="h2 fw-bold mb-2">Inquiries</h1>
        <p className="text-secondary mb-0">
          Browse the inquiries received in your workspace.
        </p>
      </div>
      <InquiriesTable />
    </div>
  );
}
