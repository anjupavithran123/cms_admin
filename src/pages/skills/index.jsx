import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function SkillsIndex() {
  const [skills, setSkills] = useState([]);

  const fetchSkills = async () => {
    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .order("name");

    if (error) console.error(error);
    else setSkills(data);
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Delete this skill?")) {
      await supabase.from("skills").delete().eq("id", id);
      fetchSkills();
    }
  };

  const getBadgeColor = (p) => {
    switch (p) {
      case "Expert":
        return "bg-green-600 text-white";
      case "Intermediate":
        return "bg-blue-600 text-white";
      default:
        return "bg-yellow-500 text-white";
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Skills</h1>
        <Link to="/skills/create" className="bg-blue-600 text-white px-3 py-2 rounded">
          + Add Skill
        </Link>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="border p-3">#</th>
              <th className="border p-3">Skill</th>
              <th className="border p-3">Proficiency</th>
              <th className="border p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((s, index) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="border p-3 w-12">{index + 1}</td>

                <td className="border p-3 font-semibold">{s.name}</td>

                <td className="border p-3">
                  <span
                    className={`px-2 py-1 rounded text-sm ${getBadgeColor(
                      s.proficiency
                    )}`}
                  >
                    {s.proficiency || "Beginner"}
                  </span>
                </td>

                <td className="border p-3">
                  <div className="flex justify-center gap-5 text-xl">
                    <Link
                      to={`/skills/edit/${s.id}`}
                      className="text-yellow-600 hover:text-yellow-800"
                      title="Edit"
                    >
                      <FaEdit />
                    </Link>

                    <button
                      onClick={() => handleDelete(s.id)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {skills.length === 0 && (
              <tr>
                <td className="text-center p-4 border" colSpan={4}>
                  No skills found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
