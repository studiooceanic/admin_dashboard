"use client";

import { useEffect, useState } from "react";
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
import { getInquiries, type ProductInquiry } from "@/lib/mock-api";

const inquiryTableFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});

const inquiryColumnHelper =
  createColumnHelper<typeof inquiryTableFeatures, ProductInquiry>();

const inquiryColumns = inquiryColumnHelper.columns([
  inquiryColumnHelper.accessor("customerName", {
    header: "Customer",
  }),
  inquiryColumnHelper.accessor("email", {
    header: "Email",
  }),
  inquiryColumnHelper.accessor("productName", {
    header: "Product",
  }),
  inquiryColumnHelper.accessor("status", {
    header: "Status",
    cell: (context) => (
      <span className="badge rounded-pill text-bg-light border text-capitalize">
        {context.getValue().replace("_", " ")}
      </span>
    ),
  }),
  inquiryColumnHelper.accessor("message", {
    header: "Message",
    cell: (context) => (
      <span
        className="d-inline-block text-truncate"
        style={{ maxWidth: "260px" }}
        title={context.getValue()}
      >
        {context.getValue()}
      </span>
    ),
  }),
  inquiryColumnHelper.accessor("createdAt", {
    header: "Received",
    cell: (context) => new Date(context.getValue()).toLocaleDateString(),
  }),
]);

export default function InquiriesTable() {
  const [inquiries, setInquiries] = useState<ProductInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadInquiries() {
      try {
        const result = await getInquiries();
        if (!controller.signal.aborted) setInquiries(result);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load inquiries.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadInquiries();
    return () => controller.abort();
  }, []);

  const table = useTable({
    features: inquiryTableFeatures,
    columns: inquiryColumns,
    data: inquiries,
    state: { globalFilter, sorting, pagination },
    onGlobalFilterChange: (updater) => {
      setGlobalFilter(updater);
      setPagination((current) => ({ ...current, pageIndex: 0 }));
    },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
  });

  const filteredInquiryCount = table.getFilteredRowModel().rows.length;
  const visibleInquiryCount = table.getRowModel().rows.length;
  const firstInquiry =
    filteredInquiryCount === 0
      ? 0
      : pagination.pageIndex * pagination.pageSize + 1;
  const lastInquiry = Math.min(
    (pagination.pageIndex + 1) * pagination.pageSize,
    filteredInquiryCount,
  );

  return (
    <div className="dashboard-table-card">
      <div className="dashboard-table-heading d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
        <div>
          <h2 className="h5 mb-1">Inquiries</h2>
          <p className="small text-secondary mb-0">
            Browse the inquiries received in your workspace.
          </p>
        </div>
        <span className="badge rounded-pill text-bg-light bg-white ">
          <i className="bi bi-envelope me-2" aria-hidden="true" />
          {inquiries.length} inquiries
        </span>
      </div>

      {error && (
        <div className="alert alert-danger m-3" role="alert">
          {error}
        </div>
      )}

      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 p-3 border-bottom">
        <div className="input-group" style={{ maxWidth: "320px" }}>
          <span className="input-group-text bg-white">
            <i className="bi bi-search" aria-hidden="true" />
          </span>
          <input
            type="search"
            className="form-control"
            placeholder="Search inquiries..."
            aria-label="Search inquiries"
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
                <td colSpan={inquiryColumns.length} className="text-center py-5">
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  />
                  Loading inquiries…
                </td>
              </tr>
            ) : visibleInquiryCount > 0 ? (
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
                  colSpan={inquiryColumns.length}
                  className="text-center py-5 text-secondary"
                >
                  <i
                    className="bi bi-envelope-open fs-3 d-block mb-2"
                    aria-hidden="true"
                  />
                  {globalFilter
                    ? "No inquiries match your search."
                    : "No inquiries to display."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="bottom-pagination d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 p-3 border-top">
        <small className="text-secondary">
          Showing {firstInquiry}–{lastInquiry} of {filteredInquiryCount} inquiries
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
  );
}
