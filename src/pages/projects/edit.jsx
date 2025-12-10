import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate, useParams } from "react-router-dom";

export default function ProjectEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: "", description: "", link: "" });

  useEffect(() => {
    const fetchProject = async () => {
      const { data } = await supabase.from("projects").select("*").eq("id", id).single();
      setForm(data);
    };
    fetchProject();
  }, [id]);

  const handleUpdate = async () => {
    await supabase.from("projects").update(form).eq("id", id);
    navigate("/projects");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Edit Project</h1>

      <div className="space-y-3">
        <input
          className="border p-2 rounded w-full"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          className="border p-2 rounded w-full"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          className="border p-2 rounded w-full"
          value={form.link}
          onChange={(e) => setForm({ ...form, link: e.target.value })}
        />

        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={handleUpdate}
        >
          Update
        </button>
      </div>
    </div>
  );
}
