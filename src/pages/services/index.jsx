import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import CRUDTable from "../../components/CRUDTable";

export default function ServicesIndex() {
  const [rows, setRows] = useState([]);
  const [activeRow, setActiveRow] = useState(null); // For description modal

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("id", { ascending: false });

    if (error) return console.error(error);
    setRows(data || []);
  }

  async function handleDelete(row) {
    if (!confirm(`Delete service "${row.title}"?`)) return;

    const { error } = await supabase.from("services").delete().eq("id", row.id);
    if (error) return alert(error.message);

    setRows((s) => s.filter((r) => r.id !== row.id));
  }

  const columns = [
    { key: "title", label: "Title" },
    {
      key: "icon",
      label: "Icon",
      render: (r) => r.icon || "-",
    },
    {
      key: "description",
      label: "Description",
      render: (r) => (
        <p className="max-w-xs truncate">
          {r.description || "-"}
        </p>
      ),
    },
    
  ];

  return (
    <div>
      <header className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Services</h2>
        <Link
          to="/services/create"
          className="px-4 py-2 bg-sky-600 text-white rounded"
        >
          New
        </Link>
      </header>

      <CRUDTable
        columns={columns}
        data={rows}
        onDelete={handleDelete}
        basePath="/services/edit"
      />

      {/* Modal for full description */}
      {activeRow && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white max-w-lg w-full p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-2">{activeRow.title}</h3>
            <p className="mb-4 whitespace-pre-wrap">{activeRow.description}</p>
            <div className="flex justify-end">
              <button
                onClick={() => setActiveRow(null)}
                className="px-4 py-2 bg-sky-600 text-white rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
