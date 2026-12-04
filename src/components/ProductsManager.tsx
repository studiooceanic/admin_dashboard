"use client";

import { type FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import type { PaginationState, SortingState } from "@tanstack/react-table";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
  type Product,
  type ProductInput,
} from "@/lib/mock-api";

type ProductForm = {
  name: string;
  category: string;
  description: string;
  price: string;
  stock: string;
};

const emptyForm: ProductForm = {
  name: "",
  category: "",
  description: "",
  price: "",
  stock: "0",
};

const productTableFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});

const productColumnHelper =
  createColumnHelper<typeof productTableFeatures, Product>();

export default function ProductsManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const result = await getProducts();
        if (!controller.signal.aborted) setProducts(result);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load products.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadProducts();
    return () => controller.abort();
  }, []);

  const resetForm = useCallback(() => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }, []);

  const startEditing = useCallback((product: Product) => {
    setForm({
      name: product.name,
      category: product.category,
      description: product.description,
      price: String(product.price),
      stock: String(product.stock),
    });
    setEditingId(product.id);
    setShowForm(true);
    setError("");
    setSuccess("");
  }, []);

  const handleDeleteProduct = useCallback(
    async (product: Product) => {
      if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
        return;
      }

      setError("");
      setSuccess("");
      try {
        await deleteProduct(product.id);
        setProducts((current) =>
          current.filter((item) => item.id !== product.id),
        );
        if (editingId === product.id) resetForm();
        setSuccess("Product deleted.");
      } catch (deleteError) {
        setError(
          deleteError instanceof Error
            ? deleteError.message
            : "Unable to delete product.",
        );
      }
    },
    [editingId, resetForm],
  );

  const columns = useMemo(
    () =>
      productColumnHelper.columns([
        productColumnHelper.accessor("name", {
          header: "Product",
          cell: (context) => (
            <div className="px-2">
              <div className="fw-semibold">{context.row.original.name}</div>
              {context.row.original.description && (
                <div className="small text-secondary">
                  {context.row.original.description}
                </div>
              )}
            </div>
          ),
        }),
        productColumnHelper.accessor("category", {
          header: "Category",
        }),
        productColumnHelper.accessor("price", {
          header: "Price",
          cell: (context) => context.getValue().toFixed(2),
        }),
        productColumnHelper.accessor("stock", {
          header: "Stock",
          cell: (context) => (
            <span
              className={`badge rounded-pill ${
                context.getValue() > 0
                  ? "text-bg-success"
                  : "text-bg-secondary"
              }`}
            >
              {context.getValue()}
            </span>
          ),
        }),
        productColumnHelper.display({
          id: "actions",
          header: () => <div className="text-end">Actions</div>,
          enableSorting: false,
          cell: (context) => {
            const product = context.row.original;

            return (
              <div className="text-end text-nowrap">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary me-2"
                  aria-label={`Edit ${product.name}`}
                  onClick={() => startEditing(product)}
                >
                  <i className="bi bi-pencil" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  aria-label={`Delete ${product.name}`}
                  onClick={() => void handleDeleteProduct(product)}
                >
                  <i className="bi bi-trash" aria-hidden="true" />
                </button>
              </div>
            );
          },
        }),
      ]),
    [handleDeleteProduct, startEditing],
  );
  
  const table = useTable({
    features: productTableFeatures,
    columns,
    data: products,
    state: { globalFilter, sorting, pagination },
    enableMultiSort: false, // disable multi-sorting for the entire table
    onGlobalFilterChange: (updater) => {
      setGlobalFilter(updater);
      setPagination((current) => ({ ...current, pageIndex: 0 }));
    },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getColumnCanGlobalFilter: (column) => column.id !== "actions",
  });

  async function submitProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    const payload: ProductInput = {
      name: form.name.trim(),
      category: form.category.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      const result = editingId
        ? await updateProduct(editingId, payload)
        : await createProduct(payload);

      setProducts((current) =>
        editingId
          ? current.map((product) => (product.id === result.id ? result : product))
          : [result, ...current],
      );
      setPagination((current) => ({ ...current, pageIndex: 0 }));
      setSuccess(editingId ? "Product updated." : "Product added.");
      resetForm();
    } catch (saveError) {
      setError(
        saveError instanceof Error ? saveError.message : "Unable to save product.",
      );
    } finally {
      setSaving(false);
    }
  }

  const filteredProductCount = table.getFilteredRowModel().rows.length;
  const visibleProductCount = table.getRowModel().rows.length;
  const firstProduct =
    filteredProductCount === 0
      ? 0
      : pagination.pageIndex * pagination.pageSize + 1;
  const lastProduct = Math.min(
    (pagination.pageIndex + 1) * pagination.pageSize,
    filteredProductCount,
  );

  return (
    <div className="products-manager">
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {success && (
        <div className="alert alert-success" role="status">
          {success}
        </div>
      )}

      <div className="dashboard-table-card">
        <div className="dashboard-table-heading d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
          <div>
            <h2 className="h5 mb-1">Product catalog</h2>
            <p className="small text-secondary mb-0">
              {products.length} {products.length === 1 ? "product" : "products"}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setError("");
              setSuccess("");
              setForm(emptyForm);
              setEditingId(null);
              setShowForm((visible) => !visible);
            }}
          >
            <i className="bi bi-plus-lg me-2" aria-hidden="true" />
            Add product
          </button>
        </div>

        {showForm && (
          <form
            className="product-form p-3 p-md-4 border-bottom"
            onSubmit={submitProduct}
          >
            <div className="d-flex justify-content-between align-items-center mb-3 p-3">
              <h3 className="h6 fw-bold mb-0">
                {editingId ? "Update product" : "Add a product"}
              </h3>
              <button
                type="button"
                className="btn-close bg-black"
                aria-label="Close product form"
                onClick={resetForm}
              />
            </div>
            <div className="row g-3 p-4">
              <div className="col-md-6">
                <label htmlFor="product-name" className="form-label text-black" style={{color: "#000"}}>
                  Product name
                </label>
                <input
                  id="product-name"
                  className="form-control bg-white  "style={{color: "#000"}}
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  maxLength={120}
                  required
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="product-category" className="form-label text-black" style={{color: "#000"}}>
                  Category
                </label>
                <input
                  id="product-category"
                  className="form-control bg-white  "style={{color: "#000"}}
                  value={form.category}
                  onChange={(event) =>
                    setForm({ ...form, category: event.target.value })
                  }
                  maxLength={80}
                  placeholder="Uncategorized"
                />
              </div>
              <div className="col-sm-6 col-md-3">
                <label htmlFor="product-price" className="form-label" style={{color: "#000"}}>
                  Price
                </label>
                <input
                  id="product-price"
                  type="number"
                  className="form-control bg-white  "style={{color: "#000"}}
                  value={form.price}
                  onChange={(event) =>
                    setForm({ ...form, price: event.target.value })
                  }
                  min="0"
                  step="0.01"
                  required
                />
              </div>
              <div className="col-sm-6 col-md-3">
                <label htmlFor="product-stock" className="form-label" style={{color: "#000"}}>
                  Stock
                </label>
                <input
                  id="product-stock"
                  type="number"
                  className="form-control bg-white  "style={{color: "#000"}}
                  value={form.stock}
                  onChange={(event) =>
                    setForm({ ...form, stock: event.target.value })
                  }
                  min="0"
                  step="1"
                  required
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="product-description" className="form-label" style={{color: "#000"}}>
                  Description
                </label>
                <input
                  id="product-description"
                  className="form-control bg-white  "style={{color: "#000"}}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  maxLength={500}
                  placeholder="Optional"
                />
              </div>
            </div>
            <div className="d-flex justify-content-end gap-2 mt-4">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary bg-success" disabled={saving}>
                {saving && (
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  />
                )}
                {editingId ? "Save changes" : "Add product"}
              </button>
            </div>
          </form>
        )}

        <div className="search-bar d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 p-3 border-bottom">
          <div className="input-group gap-1" style={{ maxWidth: "320px" }}>
            <span className="input-group-text bg-white text-black bg-secondary-subtle" >
              <i className="bi bi-search" aria-hidden="true" />
            </span>
            <input
              type="search"
              className="form-control"
              placeholder="Search products..."
              aria-label="Search products"
              value={globalFilter}
              onChange={(event) => table.setGlobalFilter(event.target.value)}
            />
          </div>
          <label className="d-flex align-items-center gap-2 small text-secondary">
            Rows
            <select
              className="form-select form-select-sm"
              style={{ width: "auto" }}
              value={table.state.pagination.pageSize}
              onChange={(event) =>
                table.setPageSize(Number(event.target.value))
              }
              aria-label="Rows per page"
            >
              {[5, 10, 20, 50].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const sortDirection = header.column.getIsSorted();

                    return (
                      <th
                        key={header.id}
                        scope="col"
                        aria-sort={
                          sortDirection === "asc"
                            ? "ascending"
                            : sortDirection === "desc"
                              ? "descending"
                              : "none"
                        }
                      >
                        <div className="d-flex align-items-center gap-2">
                          {header.column.getCanSort() ? (
                            <button
                              type="button"
                              className="product-sort-button"
                              onClick={header.column.getToggleSortingHandler()}
                            >
                              <table.FlexRender header={header} />
                            </button>
                          ) : (
                            <table.FlexRender header={header} />
                          )}
                          {header.column.getCanSort() && (
                            <span className="text-secondary" aria-hidden="true">
                              {sortDirection === "asc"
                                ? "↑"
                                : sortDirection === "desc"
                                  ? "↓"
                                  : "↕"}
                            </span>
                          )}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={columns.length} className="text-center py-5">
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      aria-hidden="true"
                    />
                    Loading products…
                  </td>
                </tr>
              ) : visibleProductCount > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id}>
                    {row.getAllCells().map((cell) => (
                      <td key={cell.id}>
                        <table.FlexRender cell={cell} />
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="text-center py-5 text-secondary"
                  >
                    <i
                      className="bi bi-box-seam fs-3 d-block mb-2"
                      aria-hidden="true"
                    />
                    {globalFilter ? "No products match your search." : "No products yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="bottom-pagination d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 p-3 border-top">
          <small className="text-secondary">
            Showing {firstProduct}–{lastProduct} of {filteredProductCount} products
          </small>
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </button>
            <span className="small text-nowrap">
              Page {table.state.pagination.pageIndex + 1} of{" "}
              {Math.max(table.getPageCount(), 1)}
            </span>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
