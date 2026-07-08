import React, { useState, useEffect, useRef } from "react";

export interface Column<T> {
  key: keyof T;
  label: string;
}

interface GenericCrudTableProps<T extends { id: number | string }> {
  data: T[];
  columns: Column<T>[];
  batchSize?: number;
}

function CRUDTable<T extends { id: number | string }>({
  data,
  columns,
  batchSize = 10,
}: GenericCrudTableProps<T>) {
  const [rows, setRows] = useState<T[]>([]);
  const [visibleCount, setVisibleCount] = useState(batchSize);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: "asc" | "desc";
  }>({ key: null, direction: "asc" });
  const loaderRef = useRef<HTMLDivElement | null>(null);

  // Sorting
  const handleSort = (key: keyof T) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const key = sortConfig.key;
    const aVal = a[key];
    const bVal = b[key];
    if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  // Filtering
  const filteredData = sortedData.filter((row) =>
    columns.some((col) =>
      String(row[col.key] ?? "")
        .toLowerCase()
        .includes(search.toLowerCase()),
    ),
  );

  // Infinite scroll logic
  useEffect(() => {
    setRows(filteredData.slice(0, visibleCount));
  }, [filteredData, visibleCount]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (target.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + batchSize, filteredData.length),
          );
        }
      },
      { threshold: 1 },
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [filteredData, batchSize]);

  return (
    <div className="p-6 h-[500px] overflow-auto border rounded">
      <h1 className="text-2xl font-bold mb-4">
        Posts Table (Infinite Scroll + Search + Sort)
      </h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search posts..."
        className="border p-2 rounded mb-4 w-full"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setVisibleCount(batchSize); // reset visible count when search changes
        }}
      />

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className="border p-2 cursor-pointer"
                onClick={() => handleSort(col.key)}
              >
                {col.label}{" "}
                {sortConfig.key === col.key
                  ? sortConfig.direction === "asc"
                    ? "▲"
                    : "▼"
                  : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
              {columns.map((col) => (
                <td key={String(col.key)} className="border p-2 text-center">
                  {String(row[col.key] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div ref={loaderRef} className="h-10 flex justify-center items-center">
        {visibleCount < filteredData.length
          ? "Loading more..."
          : "No more posts"}
      </div>
    </div>
  );
}

export default CRUDTable;

/* import React, { useState, useEffect, useRef } from "react";

export interface Column<T> {
  key: keyof T;
  label: string;
}

interface GenericCrudTableProps<T extends { id: number | string }> {
  data: T[];
  columns: Column<T>[];
  batchSize?: number; // how many rows to load per scroll
}

function CRUDTable<T extends { id: number | string }>({
  data,
  columns,
  batchSize = 10,
}: GenericCrudTableProps<T>) {
  const [rows, setRows] = useState<T[]>([]);
  const [visibleCount, setVisibleCount] = useState(batchSize);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRows(data.slice(0, visibleCount));
  }, [data, visibleCount]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (target.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + batchSize, data.length));
        }
      },
      { threshold: 1 },
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [data, batchSize]);

  return (
    <div className="p-6 h-[500px] overflow-auto border rounded">
      <h1 className="text-2xl font-bold mb-4">
        Generic CRUD Table (Infinite Scroll)
      </h1>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            {columns.map((col) => (
              <th key={String(col.key)} className="border p-2">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
              {columns.map((col) => (
                <td key={String(col.key)} className="border p-2">
                  {String(row[col.key] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Loader element for intersection observer * /}
      <div ref={loaderRef} className="h-10 flex justify-center items-center">
        {visibleCount < data.length ? "Loading more..." : "No more data"}
      </div>
    </div>
  );
}

export default CRUDTable;
 */

/* import React, { useEffect, useRef, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

// ================= TYPES =================
export interface Column<T> {
  key: keyof T | string;
  title: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
  exportable?: boolean;
}

interface CRUDTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onSort?: (key: string) => void;
  sortKey?: string;
  sortOrder?: "asc" | "desc";
  onSearch?: (value: string) => void; // NEW
  title?: string;
  toolbar?: React.ReactNode;
}

// ================= DEBOUNCE =================
function useDebounce(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounced;
}

// ================= EXPORT HELPERS =================
export function exportToPDF<T>(
  columns: Column<T>[],
  data: T[],
  fileName = "data.pdf",
) {
  const exportCols = columns.filter((c) => c.exportable !== false);
  const doc = new jsPDF();
  autoTable(doc, {
    head: [exportCols.map((c) => c.title)],
    body: data.map((row) => exportCols.map((c) => (row as any)[c.key])),
  });
  doc.save(fileName);
}

export function exportToExcel<T>(
  columns: Column<T>[],
  data: T[],
  fileName = "data.xlsx",
) {
  const exportCols = columns.filter((c) => c.exportable !== false);

  const formatted = data.map((row) => {
    const obj: any = {};
    exportCols.forEach((c) => {
      obj[c.title] = (row as any)[c.key];
    });
    return obj;
  });

  const ws = XLSX.utils.json_to_sheet(formatted);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
  XLSX.writeFile(wb, fileName);
}

// ================= REUSABLE TABLE =================
export function CRUDTable<T extends { id: number }>({
  columns,
  data,
  loading,
  hasMore,
  onLoadMore,
  onSort,
  sortKey,
  sortOrder,
  onSearch,
  title,
  toolbar,
}: CRUDTableProps<T>) {
  const observerRef = useRef<HTMLDivElement | null>(null);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  // trigger parent search
  useEffect(() => {
    onSearch && onSearch(debouncedSearch);
  }, [debouncedSearch]);

  // infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore && !loading) {
        onLoadMore();
      }
    });

    if (observerRef.current) observer.observe(observerRef.current);

    return () => {
      if (observerRef.current) observer.unobserve(observerRef.current);
    };
  }, [hasMore, loading]);

  return (
    <div className="p-2">
      <div className="bg-white shadow rounded-2xl p-4">
        <div className="flex justify-between items-center mb-4 gap-2">
          <h2 className="text-xl font-semibold">{title}</h2>

          <div className="flex gap-2">
            {/* SEARCH INPUT * /}
            {onSearch && (
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="border px-3 py-2 rounded-lg"
              />
            )}

            {toolbar}
          </div>
        </div>

        <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-white">
              <tr>
                {columns.map((col) => (
                  <th
                    key={String(col.key)}
                    className={`p-3 border-b ${col.sortable ? "cursor-pointer" : ""}`}
                    onClick={() => col.sortable && onSort?.(String(col.key))}
                  >
                    {col.title}
                    {sortKey === col.key &&
                      (sortOrder === "asc" ? " 🔼" : " 🔽")}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {data.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  {columns.map((col) => (
                    <td key={String(col.key)} className="p-3 border-b">
                      {col.render ? col.render(row) : (row as any)[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div ref={observerRef} className="text-center p-4">
            {loading && <span>Loading...</span>}
            {!hasMore && <span className="text-gray-400">No more data</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
 */
