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
import { getUsers, type User } from "@/lib/mock-api";

const userTableFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});

const userColumnHelper = createColumnHelper<typeof userTableFeatures, User>();

const userColumns = userColumnHelper.columns([
  userColumnHelper.accessor("name", {
    header: "Name",
    cell: (context) => (
      <span className="fw-semibold">{context.getValue()}</span>
    ),
  }),
  userColumnHelper.accessor("email", {
    header: "Email",
  }),
  userColumnHelper.accessor("role", {
    header: "Role",
    cell: (context) => (
      <span className="badge rounded-pill text-bg-light border text-capitalize">
        {context.getValue()}
      </span>
    ),
  }),
  userColumnHelper.accessor("createdAt", {
    header: "Joined",
    cell: (context) => new Date(context.getValue()).toLocaleDateString(),
  }),
]);

export default function UsersTable() {
  const [users, setUsers] = useState<User[]>([]);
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

    async function loadUsers() {
      try {
        const result = await getUsers();
        if (!controller.signal.aborted) setUsers(result);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load users.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadUsers();
    return () => controller.abort();
  }, []);

  const table = useTable({
    features: userTableFeatures,
    columns: userColumns,
    data: users,
    state: { globalFilter, sorting, pagination },
    onGlobalFilterChange: (updater) => {
      setGlobalFilter(updater);
      setPagination((current) => ({ ...current, pageIndex: 0 }));
    },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
  });

  const filteredUserCount = table.getFilteredRowModel().rows.length;
  const visibleUserCount = table.getRowModel().rows.length;
  const firstUser =
    filteredUserCount === 0
      ? 0
      : pagination.pageIndex * pagination.pageSize + 1;
  const lastUser = Math.min(
    (pagination.pageIndex + 1) * pagination.pageSize,
    filteredUserCount,
  );

  return (
    <div className="dashboard-table-card">
      <div className="dashboard-table-heading d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
        <div>
          <h2 className="h5 mb-1">User directory</h2>
          <p className="small text-secondary mb-0">
            Browse the registered accounts in your workspace.
          </p>
        </div>
        <span className="badge rounded-pill text-bg-light bg-white ">
          <i className="bi bi-person-lines-fill me-2" aria-hidden="true" />
          {users.length} accounts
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
            placeholder="Search users..."
            aria-label="Search users"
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
                <td colSpan={userColumns.length} className="text-center py-5">
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  />
                  Loading users…
                </td>
              </tr>
            ) : visibleUserCount > 0 ? (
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
                  colSpan={userColumns.length}
                  className="text-center py-5 text-secondary"
                >
                  <i
                    className="bi bi-person-plus fs-3 d-block mb-2"
                    aria-hidden="true"
                  />
                  {globalFilter
                    ? "No users match your search."
                    : "No users to display."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="bottom-pagination d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 p-3 border-top">
        <small className="text-secondary">
          Showing {firstUser}–{lastUser} of {filteredUserCount} users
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
