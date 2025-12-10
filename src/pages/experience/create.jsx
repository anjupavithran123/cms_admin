// src/pages/experience/create.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function ExperienceCreate() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from("experience").insert([{
        role, company, location, startDate, endDate: endDate || null, description
      }]);
      if (error) throw error;
      navigate("/experience");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed");
    } finally { setLoading(false); }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Add Experience</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        <input required placeholder="Role" value={role} onChange={e=>setRole(e.target.value)} className="w-full p-2 border rounded" />
        <input placeholder="Company" value={company} onChange={e=>setCompany(e.target.value)} className="w-full p-2 border rounded" />
        <input placeholder="Location" value={location} onChange={e=>setLocation(e.target.value)} className="w-full p-2 border rounded" />
        <div className="flex gap-2">
          <div>
            <label className="block text-xs">Start Date</label>
            <input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} className="p-2 border rounded"/>
          </div>
          <div>
            <label className="block text-xs">End Date</label>
            <input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} className="p-2 border rounded"/>
          </div>
        </div>
        <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} className="w-full p-2 border rounded" rows={5} />
        <div className="text-right">
          <button disabled={loading} className="px-4 py-2 bg-sky-600 text-white rounded">{loading ? "Saving..." : "Save"}</button>
        </div>
      </form>
    </div>
  );
}
