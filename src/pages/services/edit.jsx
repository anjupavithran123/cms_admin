// src/pages/services/edit.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function ServicesEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [row, setRow] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{ fetchRow(); }, [id]);

  async function fetchRow() {
    const { data, error } = await supabase.from("services").select("*").eq("id", id).single();
    if (error) return console.error(error);
    setRow(data);
  }

  async function handleSave(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from("services").update(row).eq("id", id);
      if (error) throw error;
      navigate("/services");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed");
    } finally { setLoading(false); }
  }

  async function handleDelete() {
    if (!confirm("Delete this service?")) return;
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) return alert(error.message);
    navigate("/services");
  }

  if (!row) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Edit Service</h2>
      <form onSubmit={handleSave} className="space-y-4 bg-white p-6 rounded shadow">
        <input value={row.title} onChange={e=>setRow({...row, title: e.target.value})} className="w-full p-2 border rounded" />
        <input value={row.icon} onChange={e=>setRow({...row, icon: e.target.value})} className="w-full p-2 border rounded" />
        <textarea value={row.description} onChange={e=>setRow({...row, description: e.target.value})} className="w-full p-2 border rounded" rows={5} />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={handleDelete} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
          <button type="submit" disabled={loading} className="px-4 py-2 bg-sky-600 text-white rounded">{loading ? "Saving..." : "Save"}</button>
        </div>
      </form>
    </div>
  );
}
