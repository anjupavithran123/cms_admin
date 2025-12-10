// src/pages/services/create.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function ServicesCreate() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [icon, setIcon] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from("services").insert([{ title, icon, description }]);
      if (error) throw error;
      navigate("/services");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed");
    } finally { setLoading(false); }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Create Service</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        <input required placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} className="w-full p-2 border rounded" />
        <input placeholder="Icon (svg string or classname)" value={icon} onChange={e=>setIcon(e.target.value)} className="w-full p-2 border rounded" />
        <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} className="w-full p-2 border rounded" rows={5} />
        <div className="text-right">
          <button disabled={loading} className="px-4 py-2 bg-sky-600 text-white rounded">{loading ? "Saving..." : "Save"}</button>
        </div>
      </form>
    </div>
  );
}
