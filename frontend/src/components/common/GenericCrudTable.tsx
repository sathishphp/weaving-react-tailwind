import React, { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import StatusToggle from "./StatusToggle";
import ConfirmDialog from "./ConfirmDialog";

export interface Column<T> {
  key: keyof T;
  label: string;
  title: string;
  flag?: boolean;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
  exportable?: boolean;
}

interface GenericCrudTableProps<
  T extends { id: number | string; flag?: number | boolean },
> {
  data: T[];
  columns: Column<T>[];
  itemsPerPage?: number;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  onStatusChange?: (row: T) => void;
  hasFlag?: boolean;
  hasPdf?: boolean;
  hasExcel?: boolean;
  hasSearch?: boolean;
  hasEdit?: boolean | ((row: T) => boolean);
  hasDelete?: boolean | ((row: T) => boolean);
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

function GenericCrudTable<
  T extends { id: number | string; flag?: number | boolean },
>({
  data,
  columns,
  itemsPerPage = 5,
  onEdit,
  onDelete,
  onStatusChange,
  hasFlag = false,
  hasPdf = false,
  hasExcel = false,
  hasSearch = false,
  hasEdit = true,
  hasDelete = true,
}: GenericCrudTableProps<T>) {
  const [rows, setRows] = useState<T[]>(data);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<T | null>(null);
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: "asc" | "desc";
  }>({ key: null, direction: "asc" });

  const canEdit = (row: T) => {
    if (!onEdit) return false;
    return typeof hasEdit === "function" ? hasEdit(row) : hasEdit;
  };

  const canDelete = (row: T) => {
    if (!onDelete) return false;
    return typeof hasDelete === "function" ? hasDelete(row) : hasDelete;
  };

  const showActionsColumn = (hasEdit && onEdit) || (hasDelete && onDelete);

  // Confirm delete
  const confirmDelete = () => {
    if (deleteTarget) {
      setRows(rows.filter((row) => row.id !== deleteTarget.id));
      onDelete?.(deleteTarget);
      setDeleteTarget(null);
    }
  };

  // Sorting
  const handleSort = (key: keyof T) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Export to PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    const tableColumn = columns.map((c) => c.label);
    const tableRows = rows.map((row) =>
      columns.map((c) => String(row[c.key] ?? "")),
    );

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
    });

    doc.save("table.pdf");
  };

  // Export to Excel
  const exportExcel = () => {
    const worksheetData = rows.map((row) =>
      columns.reduce((acc: any, col) => {
        acc[col.label] = row[col.key];
        return acc;
      }, {}),
    );

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });
    saveAs(blob, "table.xlsx");
  };

  const sortedRows = [...rows].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const key = sortConfig.key;
    const aVal = a[key];
    const bVal = b[key];
    if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  // Filtering
  const filteredRows = sortedRows.filter((row) =>
    columns.some((col) =>
      String(row[col.key] ?? "")
        .toLowerCase()
        .includes(search.toLowerCase()),
    ),
  );

  // Pagination
  const totalPages = Math.ceil(filteredRows.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRows = filteredRows.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  return (
    <div className="p-1">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 border-b">
          {hasSearch && (
            <div className="w-full md:w-1/2">
              <input
                type="text"
                placeholder="Search..."
                className="px-3 py-2 border w-full focus:ring-blue-400 rounded-lg focus:outline-none focus:ring-2"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            {/* Export Buttons */}
            <div className="flex gap-2 mb-4">
              {hasPdf && (
                <button
                  onClick={exportPDF}
                  className="bg-purple-500 text-white px-4 py-2 rounded"
                >
                  Export PDF
                </button>
              )}
              {hasExcel && (
                <button
                  onClick={exportExcel}
                  className="bg-green-500 text-white px-4 py-2 rounded"
                >
                  Export Excel
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Table */}
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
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
              {hasFlag && <th className="border p-2">Status</th>}
              {showActionsColumn && <th className="border p-2">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paginatedRows.map((row, index) => (
              <tr key={index + 1} className="hover:bg-gray-50">
                <td className="border p-2 text-center">{index + 1}</td>
                {columns.map((col) => (
                  <td key={String(col.key)} className="border p-2 text-center">
                    {String(row[col.key] ?? "")}
                  </td>
                ))}
                {hasFlag && (
                  <td className="border p-2 text-center">
                    <StatusToggle
                      defaultStatus={row.flag === 1 ? true : false}
                      onChange={() => onStatusChange?.(row)}
                    />
                  </td>
                )}
                {showActionsColumn && (
                  <td className="border p-2 text-center space-x-3">
                    {canEdit(row) && (
                      <button
                        onClick={() => onEdit?.(row)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded"
                      >
                        Edit
                      </button>
                    )}

                    {canDelete(row) && (
                      <button
                        onClick={() => setDeleteTarget(row)}
                        className="bg-red-500 text-white px-2 py-1 rounded"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-center mt-4 gap-2 mb-4">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded ${currentPage === i + 1 ? "bg-blue-500 text-white" : "bg-gray-200"
                }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Confirm Delete</h2>
            <p className="mb-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold">ID {deleteTarget.id}</span>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GenericCrudTable;
