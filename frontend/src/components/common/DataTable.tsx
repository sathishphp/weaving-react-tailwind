// components/DataTable/DataTable.tsx
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { exportToCSV, exportToExcel } from "../../utils/export";
//import { exportToCSV, exportToExcel } from "../../utils/export";

interface Column<T> {
  key: keyof T;
  label: string;
  filterable?: boolean;
  render?: (row: T) => React.ReactNode;
}

interface Props<T> {
  columns: Column<T>[];
  fetchData: Function;
  role: "admin" | "user";
}

export function DataTable<T extends { id: number }>({
  columns,
  fetchData,
  role,
}: Props<T>) {
  const [data, setData] = useState<T[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [filters, setFilters] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetchData(filters);
      setData(res.data);
    } catch {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filters]);

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const bulkDelete = () => {
    toast.success(`${selected.length} items deleted`);
    setSelected([]);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      {/* Toolbar */}
      <div className="flex justify-between mb-4">
        <div className="flex gap-2">
          <button onClick={() => exportToCSV(data, "data")} className="btn">
            CSV
          </button>
          <button onClick={() => exportToExcel(data, "data")} className="btn">
            Excel
          </button>

          {selected.length > 0 && role === "admin" && (
            <button
              onClick={bulkDelete}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete Selected
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        {columns.map(
          (col) =>
            col.filterable && (
              <input
                key={String(col.key)}
                placeholder={`Filter ${col.label}`}
                className="border p-2 rounded"
                onChange={(e) =>
                  setFilters({ ...filters, [col.key]: e.target.value })
                }
              />
            ),
        )}
      </div>

      {/* Table */}
      <table className="w-full border">
        <thead>
          <tr>
            <th></th>
            {columns.map((c) => (
              <th key={String(c.key)}>{c.label}</th>
            ))}
            {role === "admin" && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan={10}>Loading...</td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={row.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selected.includes(row.id)}
                    onChange={() => toggleSelect(row.id)}
                  />
                </td>

                {columns.map((c) => (
                  <td key={String(c.key)}>
                    {c.render ? c.render(row) : (row[c.key] as any)}
                  </td>
                ))}

                {role === "admin" && (
                  <td>
                    <button className="text-blue-500">Edit</button>
                    <button className="text-red-500 ml-2">Delete</button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
