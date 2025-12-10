import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate, useParams } from "react-router-dom";

export default function SkillEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [proficiency, setProficiency] = useState("Beginner");

  useEffect(() => {
    const fetchSkill = async () => {
      const { data, error } = await supabase
        .from("skills")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error(error);
      } else {
        setName(data.name);
        setProficiency(data.proficiency || "Beginner");
      }
    };
    fetchSkill();
  }, [id]);

  const handleUpdate = async () => {
    if (!name.trim()) return alert("Skill name is required");

    const { error } = await supabase
      .from("skills")
      .update({
        name: name.trim(),
        proficiency,
      })
      .eq("id", id);

    if (error) {
      alert("Failed to update skill: " + error.message);
    } else {
      navigate("/skills");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit Skill</h1>

      <div className="space-y-3">
        <input
          className="border p-2 rounded w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={proficiency}
          onChange={(e) => setProficiency(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Expert</option>
        </select>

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
