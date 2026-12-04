 
import CategoriesManager from "@/components/CategoriesManager";

export default function CategoriesPage() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-section-heading">
        <span className="dashboard-eyebrow text-primary">CATALOG</span>
        <h1 className="h2 fw-bold mb-2">Categories</h1>
        <p className="text-secondary mb-0">
          Manage your product categories and organize your catalog.
        </p>
      </div>
      <CategoriesManager />
    </div>
  );
}
