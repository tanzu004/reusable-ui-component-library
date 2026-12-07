import React from "react";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T) => React.ReactNode;
  align?: "left" | "right";
}

export interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  getRowKey: (row: T, index: number) => string;
  emptyMessage?: string;
  caption?: string;
}

export function Table<T extends Record<string, unknown>>({
  data,
  columns,
  getRowKey,
  emptyMessage = "No data available.",
  caption,
}: TableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="rounded-token border border-dashed border-border bg-surface p-8 text-center text-sm text-slate-500">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-token border border-border bg-surface">
      <table className="w-full border-collapse text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                scope="col"
                className={`px-4 py-3 ${col.align === "right" ? "text-right" : "text-left"}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((row, idx) => (
            <tr key={getRowKey(row, idx)} className="hover:bg-slate-50">
              {columns.map((col) => (
                <td
                  key={String(col.key)}
                  className={`px-4 py-3 text-slate-800 ${col.align === "right" ? "text-right tabular-nums" : "text-left"}`}
                >
                  {col.render ? col.render(row) : String(row[col.key as keyof T] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
