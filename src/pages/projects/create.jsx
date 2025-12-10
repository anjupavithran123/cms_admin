import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate } from "react-router-dom";

export default function ProjectCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", link: "" });

  const handleSubmit = async () => {
    if (!form.title) return alert("Title is required");

    await supabase.from("projects").insert([form]);
    navigate("/projects");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add New Project</h1>

      <div className="space-y-3">
        <input
          className="border p-2 rounded w-full"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          className="border p-2 rounded w-full"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          className="border p-2 rounded w-full"
          placeholder="Link"
          value={form.link}
          onChange={(e) => setForm({ ...form, link: e.target.value })}
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={handleSubmit}
        >
          Save
        </button>
      </div>
    </div>
  );
}
