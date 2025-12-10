import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function ProjectIndex() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("projects").select("*");
    if (error) {
      console.error("Error fetching projects:", error.message);
      setProjects([]);
    } else {
      setProjects(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return console.error("Delete error:", error.message);
    fetchProjects();
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Link
          to="/projects/create"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add New
        </Link>
      </div>

      {loading ? (
        <p>Loading projects...</p>
      ) : projects.length === 0 ? (
        <p>No projects added yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="border p-3 w-12">#</th>
                <th className="border p-3">Title</th>
                <th className="border p-3">Description</th>
                <th className="border p-3">Link</th>
                <th className="border p-3 text-center w-32">Actions</th>
              </tr>
            </thead>

            <tbody>
              {projects.map((p, index) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="border p-3">{index + 1}</td>

                  <td className="border p-3 font-semibold">{p.title}</td>

                  <td className="border p-3">
                    {p.description || "-"}
                  </td>

                  <td className="border p-3">
                    {p.link ? (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        Open
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>

                  <td className="border p-3">
                    <div className="flex justify-center gap-5 text-xl">
                      <Link
                        to={`/projects/edit/${p.id}`}
                        className="text-yellow-600 hover:text-yellow-800"
                        title="Edit"
                      >
                        <FaEdit />
                      </Link>

                      <button
                        onClick={() => handleDelete(p.id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
