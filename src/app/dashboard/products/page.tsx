import ProductsManager from "@/components/ProductsManager";

export default function ProductsPage() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-section-heading">
        <span className="dashboard-eyebrow text-primary">CATALOG</span>
        <h1 className="h2 fw-bold mb-2">Products</h1>
        <p className="text-secondary mb-0">
          Add products and keep your catalog up to date.
        </p>
      </div>
      <ProductsManager />
    </div>
  );
}
