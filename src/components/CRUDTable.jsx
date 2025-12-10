// src/components/CRUDTable.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function CRUDTable({ columns, data, onDelete, basePath }) {
  return (
    <div className="bg-white shadow rounded-md overflow-x-auto">
      <table className="min-w-full divide-y">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-2 text-left text-sm font-medium text-gray-600">
                {c.label}
              </th>
            ))}
            <th className="px-4 py-2 text-right text-sm text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {data?.length ? (
            data.map((row) => (
              <tr key={row.id}>
                {columns.map((c) => (
                  <td className="px-4 py-3 text-sm text-gray-700" key={c.key}>
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
                <td className="px-4 py-3 text-sm text-right">
                  <Link to={`${basePath}/${row.id}`} className="px-3 py-1 mr-2 rounded-md border text-sm">
                    Edit
                  </Link>
                  <button
                    onClick={() => onDelete(row)}
                    className="px-3 py-1 rounded-md bg-red-600 text-white text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + 1} className="px-4 py-6 text-center text-sm text-gray-500">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
