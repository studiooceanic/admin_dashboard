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
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
  type Category,
  type CategoryInput,
} from "@/lib/mock-api";

type CategoryForm = {
  name: string;
  description: string;
  status: CategoryInput["status"];
};

const emptyForm: CategoryForm = {
  name: "",
  description: "",
  status: "active",
};

const categoryTableFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});

const categoryColumnHelper =
  createColumnHelper<typeof categoryTableFeatures, Category>();

export default function CategoriesManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CategoryForm>(emptyForm);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      try {
        const result = await getCategories();
        if (!controller.signal.aborted) setCategories(result);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load categories.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadCategories();
    return () => controller.abort();
  }, []);

  const resetForm = useCallback(() => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }, []);

  const startEditing = useCallback((category: Category) => {
    setForm({
      name: category.name,
      description: category.description,
      status: category.status,
    });
    setEditingId(category.id);
    setShowForm(true);
    setError("");
    setSuccess("");
  }, []);

  const handleDeleteCategory = useCallback(
    async (category: Category) => {
      if (!window.confirm(`Delete "${category.name}"? This cannot be undone.`)) {
        return;
      }

      setError("");
      setSuccess("");
      try {
        await deleteCategory(category.id);
        setCategories((current) =>
          current.filter((item) => item.id !== category.id),
        );
        if (editingId === category.id) resetForm();
        setSuccess("Category deleted.");
      } catch (deleteError) {
        setError(
          deleteError instanceof Error
            ? deleteError.message
            : "Unable to delete category.",
        );
      }
    },
    [editingId, resetForm],
  );

  const columns = useMemo(
    () =>
      categoryColumnHelper.columns([
        categoryColumnHelper.accessor("name", {
          header: "Category",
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
        categoryColumnHelper.accessor("slug", {
          header: "Slug",
          cell: (context) => (
            <code className="text-secondary">{context.getValue()}</code>
          ),
        }),
        categoryColumnHelper.accessor("productCount", {
          header: "Products",
          cell: (context) => context.getValue() ?? 0,
        }),
        categoryColumnHelper.accessor("status", {
          header: "Status",
          cell: (context) => (
            <span
              className={`badge rounded-pill ${
                context.getValue() === "active"
                  ? "text-bg-success"
                  : "text-bg-secondary"
              }`}
            >
              {context.getValue()}
            </span>
          ),
        }),
        categoryColumnHelper.accessor("createdAt", {
          header: "Created",
          cell: (context) => new Date(context.getValue()).toLocaleDateString(),
        }),
        categoryColumnHelper.display({
          id: "actions",
          header: () => <div className="text-end">Actions</div>,
          enableSorting: false,
          cell: (context) => {
            const category = context.row.original;

            return (
              <div className="text-end text-nowrap">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary me-2"
                  aria-label={`Edit ${category.name}`}
                  onClick={() => startEditing(category)}
                >
                  <i className="bi bi-pencil" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  aria-label={`Delete ${category.name}`}
                  onClick={() => void handleDeleteCategory(category)}
                >
                  <i className="bi bi-trash" aria-hidden="true" />
                </button>
              </div>
            );
          },
        }),
      ]),
    [handleDeleteCategory, startEditing],
  );

  const table = useTable({
    features: categoryTableFeatures,
    columns,
    data: categories,
    state: { globalFilter, sorting, pagination },
    onGlobalFilterChange: (updater) => {
      setGlobalFilter(updater);
      setPagination((current) => ({ ...current, pageIndex: 0 }));
    },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getColumnCanGlobalFilter: (column) => column.id !== "actions",
  });

  async function submitCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    const payload: CategoryInput = {
      name: form.name.trim(),
      description: form.description.trim(),
      status: form.status,
    };

    try {
      const result = editingId
        ? await updateCategory(editingId, payload)
        : await createCategory(payload);
      const savedCategory = {
        ...result,
        productCount:
          categories.find((category) => category.id === result.id)
            ?.productCount ?? 0,
      };

      setCategories((current) =>
        editingId
          ? current.map((category) =>
              category.id === savedCategory.id ? savedCategory : category,
            )
          : [savedCategory, ...current],
      );
      setPagination((current) => ({ ...current, pageIndex: 0 }));
      setSuccess(editingId ? "Category updated." : "Category added.");
      resetForm();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save category.",
      );
    } finally {
      setSaving(false);
    }
  }

  const filteredCategoryCount = table.getFilteredRowModel().rows.length;
  const visibleCategoryCount = table.getRowModel().rows.length;
  const firstCategory =
    filteredCategoryCount === 0
      ? 0
      : pagination.pageIndex * pagination.pageSize + 1;
  const lastCategory = Math.min(
    (pagination.pageIndex + 1) * pagination.pageSize,
    filteredCategoryCount,
  );

  return (
    <div className="categories-manager">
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
            <h2 className="h5 mb-1">Product categories</h2>
            <p className="small text-secondary mb-0">
              {categories.length}{" "}
              {categories.length === 1 ? "category" : "categories"}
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
            Add category
          </button>
        </div>

        {showForm && (
          <form
            className="p-3 p-md-4 border-bottom"
            onSubmit={submitCategory}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3 className="h6 fw-bold mb-0">
                {editingId ? "Update category" : "Add a category"}
              </h3>
              <button
                type="button"
                className="btn-close bg-black"
                aria-label="Close category form"
                onClick={resetForm}
              />
            </div>
            <div className="row g-3 p-4">
              <div className="col-md-6">
                <label htmlFor="category-name" className="form-label" style={{color: "#000"}}>
                  Category name
                </label>
                <input
                  id="category-name"
                  className="form-control bg-white  "style={{color: "#000"}}
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  maxLength={80}
                  required
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="category-status" className="form-label" style={{color: "#000"}}>
                  Status
                </label>
                <select
                  id="category-status"
                  className="form-select bg-white rounded m-2  "style={{color: "#000"}}
                  value={form.status}
                  onChange={(event) => {
                    const status = event.target.value;
                    if (status === "active" || status === "inactive") {
                      setForm({ ...form, status });
                    }
                  }}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="col-12">
                <label htmlFor="category-description" className="form-label" style={{color: "#000"}}>
                  Description
                </label>
                <textarea
                  id="category-description"
                  className="form-control bg-white  "style={{color: "#000"}}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  maxLength={500}
                  rows={3}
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
                {editingId ? "Save changes" : "Add category"}
              </button>
            </div>
          </form>
        )}

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 p-3 border-bottom">
          <div className="input-group" style={{ maxWidth: "320px" }}>
            <span className="input-group-text bg-white">
              <i className="bi bi-search" aria-hidden="true" />
            </span>
            <input
              type="search"
              className="form-control"
              placeholder="Search categories..."
              aria-label="Search categories"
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
              onChange={(event) => table.setPageSize(Number(event.target.value))}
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
                    Loading categories…
                  </td>
                </tr>
              ) : visibleCategoryCount > 0 ? (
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
                      className="bi bi-folder2-open fs-3 d-block mb-2"
                      aria-hidden="true"
                    />
                    {globalFilter
                      ? "No categories match your search."
                      : "No categories yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="bottom-pagination d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 p-3 border-top">
          <small className="text-secondary">
            Showing {firstCategory}–{lastCategory} of {filteredCategoryCount}{" "}
            categories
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
