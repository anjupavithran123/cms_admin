import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import CRUDTable from "../../components/CRUDTable";

export default function TestimonialsIndex() {
  const [rows, setRows] = useState([]);
  const [activeMessage, setActiveMessage] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("id", { ascending: false });

    if (error) return console.error(error);
    setRows(data || []);
  }

  async function handleDelete(row) {
    if (!confirm(`Delete testimonial by ${row.name}?`)) return;

    const { error } = await supabase
      .from("testimonials")
      .delete()
      .eq("id", row.id);

    if (error) return alert(error.message);

    setRows((s) => s.filter((r) => r.id !== row.id));
  }

  // ✅ Toggle Publish/Draft (ONLY if you have "published" column)
  async function togglePublish(row) {
    const { error } = await supabase
      .from("testimonials")
      .update({ published: !row.published })
      .eq("id", row.id);

    if (error) return alert(error.message);

    setRows((s) =>
      s.map((r) =>
        r.id === row.id ? { ...r, published: !r.published } : r
      )
    );
  }

  // ✅ TABLE COLUMNS (UPGRADED)
  const columns = [
    {
      key: "image",
      label: "Image",
      render: (row) =>
        row.image ? (
          <img
            src={row.image}
            alt={row.name}
            className="w-14 h-14 object-cover rounded"
          />
        ) : (
          <span className="text-gray-400 text-sm">No Image</span>
        ),
    },

    { key: "name", label: "Name" },
    { key: "position", label: "Position" },

    // ✅ MESSAGE WITH READ MORE MODAL
    {
      key: "message",
      label: "Message",
      render: (row) => (
        <p className="max-w-xs truncate">
          {row.message}
        </p>
      ),
    },
    
    // ✅ STAR RATING UI
    {
      key: "rating",
      label: "Rating",
      render: (row) => (
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={n <= row.rating ? "text-yellow-400" : "text-gray-300"}
            >
              ★
            </span>
          ))}
        </div>
      ),
    },

    
  ];

  return (
    <div>
      <header className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Testimonials</h2>

        <Link
          to="/testimonials/create"
          className="px-4 py-2 bg-sky-600 text-white rounded"
        >
          New
        </Link>
      </header>

      <CRUDTable
        columns={columns}
        data={rows}
        onDelete={handleDelete}
        basePath="/testimonials/edit"
      />

      {/* ✅ MESSAGE MODAL */}
      {activeMessage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white max-w-lg w-full p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-2">
              {activeMessage.name}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              {activeMessage.position}
            </p>

            <p className="mb-6 whitespace-pre-line">
              {activeMessage.message}
            </p>

            <div className="flex justify-end">
              <button
                onClick={() => setActiveMessage(null)}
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
