import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import { useEffect, useState, useMemo } from "react";

export default function DataTable({
  columns,
  data = [],
  loading = false,
  onSearch,
  pagination,
  setPagination,
}) {
  const [search, setSearch] = useState("");

  // 🔍 SEARCH (debounce)
  useEffect(() => {
    const delay = setTimeout(() => {
      onSearch?.(search);
    }, 400);

    return () => clearTimeout(delay);
  }, [search, onSearch]);

  // ✅ fallback pagination
  const safePagination = useMemo(
    () =>
      pagination ?? {
        pageIndex: 0,
        pageSize: 5,
      },
    [pagination]
  );

  // 🔥 TABLE CONFIG (FIXED)
  const table = useReactTable({
    data,
    columns,

    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),

    // ✅ IMPORTANT FIX 1
    manualPagination: false,

    // ✅ IMPORTANT FIX 2
    pageCount: Math.ceil(data.length / safePagination.pageSize),

    state: {
      pagination: safePagination,
    },

    // pagination updater
    onPaginationChange: (updater) => {
      if (!setPagination) return;

      setPagination((old) =>
        typeof updater === "function" ? updater(old) : updater
      );
    },
  });

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">

      {/* SEARCH */}
      <div className="p-3 flex justify-between items-center border-b bg-gray-50 rounded-t-lg">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="w-64 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-amber-300 bg-white"
        />
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-amber-100">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="text-left px-3 py-2 font-semibold text-amber-900 whitespace-nowrap"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="100%" className="text-center py-6 text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan="100%" className="text-center py-6 text-gray-400">
                  No records found
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-b hover:bg-gray-50 transition">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-3 py-2 whitespace-nowrap">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex items-center justify-between px-3 py-3 border-t text-sm">

        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="px-3 py-1 border rounded-md disabled:opacity-40"
        >
          Previous
        </button>

        <span>
          Page{" "}
          <b>{table.getState().pagination.pageIndex + 1}</b>
        </span>

        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="px-3 py-1 border rounded-md disabled:opacity-40"
        >
          Next
        </button>

      </div>
    </div>
  );
}