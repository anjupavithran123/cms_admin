// src/pages/testimonials/edit.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase, uploadFile } from "../../lib/supabase";

export default function TestimonialsEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [row, setRow] = useState(null);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{ fetchRow(); }, [id]);

  async function fetchRow() {
    const { data, error } = await supabase.from("testimonials").select("*").eq("id", id).single();
    if (error) return console.error(error);
    setRow(data);
  }

  async function handleSave(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const imageURL = image ? await uploadFile({ file: image, path: "testimonials" }) : row.image;
      const { error } = await supabase.from("testimonials").update({ ...row, image: imageURL }).eq("id", id);
      if (error) throw error;
      navigate("/testimonials");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed");
    } finally { setLoading(false); }
  }

  async function handleDelete() {
    if (!confirm("Delete this testimonial?")) return;
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (error) return alert(error.message);
    navigate("/testimonials");
  }

  if (!row) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Edit Testimonial</h2>
      <form onSubmit={handleSave} className="space-y-4 bg-white p-6 rounded shadow">
        <input value={row.name} onChange={(e)=>setRow({...row, name: e.target.value})} className="w-full p-2 border rounded" />
        <input value={row.position} onChange={(e)=>setRow({...row, position: e.target.value})} className="w-full p-2 border rounded" />
        <textarea value={row.message} onChange={(e)=>setRow({...row, message: e.target.value})} className="w-full p-2 border rounded" rows={5} />
        <div>
          <label>Rating</label>
          <select value={row.rating} onChange={(e)=>setRow({...row, rating: Number(e.target.value)})} className="ml-2 p-1 border rounded">
            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <div>
          {row.image && <img src={row.image} alt="" className="w-28 h-20 object-cover rounded mb-2" />}
          <input type="file" accept="image/*" onChange={(e)=>setImage(e.target.files[0])} />
        </div>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={handleDelete} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
          <button type="submit" disabled={loading} className="px-4 py-2 bg-sky-600 text-white rounded">{loading ? "Saving..." : "Save"}</button>
        </div>
      </form>
    </div>
  );
}
